---
title: "SQLite事务与幂等写入：避免重跑任务覆盖好数据"
date: "2026-04-01"
publishedAt: "2026-12-14"
updated: "2026-12-14"
archiveMonth: "2026-04"
backfilled: true
author: "杨青松"
tags: ["SQLite", "数据库", "Python"]
excerpt: "通过可执行示例理解唯一约束、参数化SQL、事务与UPSERT，解释WAL能解决什么，以及不能解决什么。"
coverImage: "/covers/sql.svg"
---

# SQLite事务与幂等写入：避免重跑任务覆盖好数据

个人工具和小型业务系统经常从SQLite起步。真正容易出问题的地方，是重跑脚本、部分失败和多个写入者共同访问同一份数据。

## 让数据库约束表达业务身份

假设每天为每个对象保存一个快照，业务身份是日期和对象编码，就应该在表结构中固定下来：

```sql
CREATE TABLE snapshots (
    day TEXT NOT NULL,
    code TEXT NOT NULL,
    payload TEXT NOT NULL,
    PRIMARY KEY (day, code)
);
```

这比“先查询是否存在，再决定插入”更可靠，因为两个进程可能同时查到不存在。唯一约束用于兜住最终写入结果。

## UPSERT要明确哪些字段可以被覆盖

下面的Python示例只依赖标准库，可以直接执行。它展示的是“空快照不得覆盖有效快照”这一条业务规则：

```python
import json
import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as db:
    db.execute("""CREATE TABLE snapshots (
        day TEXT NOT NULL, code TEXT NOT NULL, payload TEXT NOT NULL,
        PRIMARY KEY(day, code)
    )""")

    def save(payload):
        with db:
            db.execute("""
                INSERT INTO snapshots(day, code, payload) VALUES (?, ?, ?)
                ON CONFLICT(day, code) DO UPDATE SET
                    payload = CASE
                        WHEN excluded.payload = '{}' THEN snapshots.payload
                        ELSE excluded.payload
                    END
            """, ("2026-04-01", "demo", json.dumps(payload)))

    save({"value": 12})
    save({})
    value = json.loads(db.execute("SELECT payload FROM snapshots").fetchone()[0])
    assert value == {"value": 12}
```

这里的空对象判断针对教学示例，不是通用数据清洗方案。真实业务应在写入前校验数据结构，并区分“没有取到数据”和“用户明确要清空”。否则保护旧值也可能阻止合法修改。

参数通过占位符传递，不拼接进SQL；事务成功才提交，异常则回滚。Python连接上下文负责事务，但不负责关闭连接，因此示例额外使用`closing`。相关行为见[Python sqlite3文档](https://docs.python.org/3/library/sqlite3.html)。

## WAL不意味着可以无限并发写

WAL可以改善读写并发，但SQLite仍然需要协调写入者。实践中应该缩短写事务：先完成网络获取与解析，再进入事务落库。不要拿着数据库写锁等待外部接口。

可以设置合理的连接超时，并在任务层避免同一批数据重复执行。超时不是无限重试的理由，错误需要留下任务标识和失败阶段。[SQLite的WAL说明](https://www.sqlite.org/wal.html)解释了并发及检查点相关限制。

## 备份和恢复也属于数据设计

使用WAL时，只在应用运行中复制主数据库文件，可能遗漏尚未合并的数据。可以使用SQLite备份接口，或在明确的停写与检查点流程下生成一致副本。

验证备份时，除了检查文件大小，还应尝试打开、执行完整性检查、查询关键日期和样本记录。能解压的文件，不一定是能恢复业务的备份。

## 最值得保留的回归场景

重复写同一个业务键只保留一条；空结果不能误覆盖有效记录；批次中间失败能够回滚；不同连接竞争写入时有可识别错误；恢复后的关键查询结果与备份时一致。

这些检查比单纯统计“写入了多少行”更接近业务正确性。
