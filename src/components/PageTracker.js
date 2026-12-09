import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import analyticsService from '../lib/analyticsService';

// 节流函数：限制函数调用频率
const throttle = (fn, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
};

const PageTracker = () => {
  const location = useLocation();
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const trackPageView = async () => {
      await analyticsService.trackPageView(location.pathname, {
        title: document.title,
        referrer: document.referrer,
        screenSize: `${window.screen.width}x${window.screen.height}`,
        viewportSize: `${window.innerWidth}x${window.innerHeight}`,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      });
    };

    const timer = setTimeout(trackPageView, 100);
    startTimeRef.current = Date.now();
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    // 节流后的点击追踪 - 仅追踪有意义的元素
    const throttledTrackClick = throttle((data) => {
      analyticsService.trackUserAction('click', data);
    }, 2000);

    const trackUserInteractions = (event) => {
      const target = event.target;
      const tagName = target.tagName.toLowerCase();

      // 只追踪有意义的交互：按钮、链接、表单提交
      if (tagName === 'button' || tagName === 'a' || target.closest('button') || target.closest('a')) {
        throttledTrackClick({
          element: tagName,
          className: typeof target.className === 'string' ? target.className : '',
          id: target.id,
          text: target.textContent?.slice(0, 50),
          href: target.href || null
        });
      }
    };

    const trackFormSubmit = (event) => {
      if (event.target.tagName === 'FORM') {
        analyticsService.trackUserAction('form_submit', {
          formId: event.target.id,
          formAction: event.target.action
        });
      }
    };

    // 节流后的滚动追踪
    const throttledTrackScroll = throttle(() => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      );
      if (scrollPercent % 25 === 0) {
        analyticsService.trackUserAction('scroll', { scrollPercent });
      }
    }, 5000);

    // 页面停留时间追踪（每60秒记录一次）
    const trackTimeOnPage = () => {
      const timeSpent = Math.round((Date.now() - startTimeRef.current) / 1000);
      analyticsService.trackUserAction('time_on_page', { seconds: timeSpent });
    };

    const timeInterval = setInterval(trackTimeOnPage, 60000);

    document.addEventListener('click', trackUserInteractions);
    document.addEventListener('submit', trackFormSubmit);
    window.addEventListener('scroll', throttledTrackScroll);

    return () => {
      document.removeEventListener('click', trackUserInteractions);
      document.removeEventListener('submit', trackFormSubmit);
      window.removeEventListener('scroll', throttledTrackScroll);
      clearInterval(timeInterval);
    };
  }, [location.pathname]);

  return null;
};

export default PageTracker;
