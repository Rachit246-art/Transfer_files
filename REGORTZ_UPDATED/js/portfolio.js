  (function () {
      const stages = document.querySelectorAll('[data-reveal-stage]');
      
      if (!('IntersectionObserver' in window) || !stages.length) {
        stages.forEach(el => el.classList.add('is-visible'));
        return;
      }

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index) || 0;
            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, index * 120);
            io.unobserve(entry.target);
          }
        });
      }, { 
        rootMargin: '0px 0px -50px 0px', 
        threshold: 0.1 
      });

      stages.forEach(el => io.observe(el));
    })();
















     // Intersection Observer for reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer.observe(el);
    });