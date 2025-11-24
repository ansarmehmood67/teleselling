import { useState, useEffect, useRef } from "react";

const CTA = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const formContainerRef = useRef<HTMLDivElement>(null);

  // Reset form submitted state on component mount (when user visits/reloads page)
  useEffect(() => {
    setFormSubmitted(false);
    // Also reset the window property
    if ((window as any).__mailerliteFormSubmitted) {
      (window as any).__mailerliteFormSubmitted = false;
    }
    // Reset MailerLite form state if it exists
    const formContainer = document.getElementById('mlb2-33749034');
    if (formContainer) {
      const successBody = formContainer.querySelector('.ml-form-successBody') as HTMLElement;
      const embedBody = formContainer.querySelector('.ml-form-embedBody') as HTMLElement;
      if (successBody) {
        successBody.style.display = 'none';
      }
      if (embedBody) {
        embedBody.style.display = '';
      }
    }
  }, []);

  // Track if form has been submitted in this session
  const formSubmissionAttempted = useRef(false);

  // Listen for MailerLite form success and handle form submission
  useEffect(() => {
    const handleSuccess = () => {
      console.log('MailerLite success event triggered');
      setFormSubmitted(true);
    };

    // Listen for custom success event
    window.addEventListener('mailerlite-success', handleSuccess);
    
    // Monitor MailerLite success body visibility and form state changes
    // Only check if form submission was attempted
    const checkSuccess = () => {
      // Don't check if form hasn't been submitted yet
      if (!formSubmissionAttempted.current) return;
      const formContainer = document.getElementById('mlb2-33749034');
      if (!formContainer) return;

      // Check if success body is visible
      const successBody = formContainer.querySelector('.ml-form-successBody') as HTMLElement;
      const embedBody = formContainer.querySelector('.ml-form-embedBody') as HTMLElement;
      
      // Success body is visible (not display:none)
      if (successBody) {
        const computedStyle = window.getComputedStyle(successBody);
        const inlineStyle = successBody.style.display;
        
        // Check both computed style and inline style
        if ((computedStyle.display !== 'none' && computedStyle.visibility !== 'hidden') || 
            (inlineStyle && inlineStyle !== 'none')) {
          console.log('MailerLite success body visible');
          setFormSubmitted(true);
          return;
        }
      }

      // Alternative: Check if form body is hidden and success message exists
      if (embedBody) {
        const embedBodyStyle = window.getComputedStyle(embedBody);
        const embedBodyInline = embedBody.style.display;
        if ((embedBodyStyle.display === 'none' || embedBodyInline === 'none') && successBody) {
          console.log('Form body hidden, success detected');
          setFormSubmitted(true);
          return;
        }
      }

      // Check for success content text (case insensitive)
      const successContent = formContainer.querySelector('.ml-form-successContent');
      if (successContent) {
        const contentText = successContent.textContent?.toLowerCase() || '';
        if (contentText.includes('grazie') || contentText.includes('thank') || contentText.includes('success')) {
          console.log('Success content text found');
          setFormSubmitted(true);
          return;
        }
      }

      // Check if submit button is disabled/hidden (form submitted)
      const submitButton = formContainer.querySelector('button[type="submit"]') as HTMLElement;
      const loadingButton = formContainer.querySelector('button.loading') as HTMLElement;
      if (submitButton && loadingButton) {
        const submitHidden = window.getComputedStyle(submitButton).display === 'none';
        const loadingVisible = window.getComputedStyle(loadingButton).display !== 'none';
        if (submitHidden && !loadingVisible && successBody) {
          console.log('Submit button hidden, form likely submitted');
          setTimeout(() => setFormSubmitted(true), 500);
        }
      }
    };

    // Use MutationObserver to watch for DOM changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' || mutation.type === 'childList') {
          checkSuccess();
        }
      });
    });

    // Start observing after form is rendered
    const startObserving = () => {
      const formContainer = document.getElementById('mlb2-33749034');
      if (formContainer) {
        observer.observe(formContainer, {
          attributes: true,
          childList: true,
          subtree: true,
          attributeFilter: ['style', 'class']
        });
      }
    };

    // Check periodically after form might be submitted (only if form hasn't been submitted yet)
    const interval = setInterval(() => {
      if (!formSubmitted) {
        checkSuccess();
        
        // Also check window property set by success callback
        if ((window as any).__mailerliteFormSubmitted) {
          console.log('Form submitted flag detected');
          setFormSubmitted(true);
          // Clear the flag after using it
          (window as any).__mailerliteFormSubmitted = false;
        }
      }
    }, 500);

    // Start observing after a short delay
    setTimeout(startObserving, 1000);

    // Intercept form submission to prevent new window and handle errors inline
    const handleFormSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (form.closest('#mlb2-33749034')) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('Form submitted, intercepting...');
        formSubmissionAttempted.current = true;
        
        // Ensure form doesn't open in new window
        form.target = '_self';
        form.removeAttribute('target');
        
        // Get form data
        const formData = new FormData(form);
        
        // Get reCAPTCHA response
        const recaptchaDiv = form.querySelector('#recaptcha-33749034') || form.querySelector('.g-recaptcha');
        let recaptchaResponse = '';
        
        if (recaptchaDiv && (window as any).grecaptcha) {
          try {
            const widgetId = (recaptchaDiv as any).getAttribute('data-widget-id');
            if (widgetId) {
              recaptchaResponse = (window as any).grecaptcha.getResponse(widgetId);
            } else {
              // Try to find widget ID from iframe
              const iframe = recaptchaDiv.querySelector('iframe');
              if (iframe) {
                const widgetIdMatch = iframe.getAttribute('data-widget-id') || 
                  iframe.getAttribute('id')?.match(/\d+/)?.[0];
                if (widgetIdMatch) {
                  recaptchaResponse = (window as any).grecaptcha.getResponse(parseInt(widgetIdMatch));
                }
              }
            }
          } catch (err) {
            console.error('Error getting reCAPTCHA response:', err);
          }
        }
        
        // Add reCAPTCHA response to form data if available
        if (recaptchaResponse) {
          formData.append('g-recaptcha-response', recaptchaResponse);
        }
        
        // Convert form data to URL-encoded string
        const params = new URLSearchParams();
        for (const [key, value] of formData.entries()) {
          params.append(key, value as string);
        }
        
        // Submit via JSONP to handle response inline
        const formAction = form.getAttribute('action') || '';
        const callbackName = 'ml_jsonp_callback_' + Date.now();
        
        // Remove any existing error messages
        const formContainer = form.closest('#mlb2-33749034');
        if (formContainer) {
          const existingError = formContainer.querySelector('.ml-form-error-message');
          if (existingError) {
            existingError.remove();
          }
        }
        
        // Create script tag for JSONP request
        const script = document.createElement('script');
        const url = new URL(formAction);
        params.forEach((value, key) => {
          url.searchParams.append(key, value);
        });
        url.searchParams.append('callback', callbackName);
        script.src = url.toString();
        
        // Set up callback to handle response
        (window as any)[callbackName] = (response: any) => {
          console.log('MailerLite response:', response);
          
          // Clean up callback and script
          delete (window as any)[callbackName];
          if (script.parentNode) {
            document.body.removeChild(script);
          }
          
          if (response.success) {
            // Success - show thank you message
            setFormSubmitted(true);
          } else {
            // Error - show inline error message
            if (formContainer) {
              // Find or create error message container
              let errorContainer = formContainer.querySelector('.ml-form-error-message');
              if (!errorContainer) {
                errorContainer = document.createElement('div');
                errorContainer.className = 'ml-form-error-message';
                errorContainer.style.cssText = 'color: #ff0000; padding: 15px; margin: 15px 0; background: rgba(255,0,0,0.1); border: 1px solid #ff0000; border-radius: 4px; text-align: center; font-weight: bold;';
                const submitButton = form.querySelector('button[type="submit"]');
                if (submitButton && submitButton.parentNode) {
                  submitButton.parentNode.insertBefore(errorContainer, submitButton);
                } else {
                  form.appendChild(errorContainer);
                }
              }
              errorContainer.textContent = response.message || 'Si è verificato un errore. Riprova.';
              
              // Reset reCAPTCHA if it failed
              if (response.message && response.message.toLowerCase().includes('recaptcha')) {
                if (recaptchaDiv && (window as any).grecaptcha) {
                  try {
                    const widgetId = (recaptchaDiv as any).getAttribute('data-widget-id');
                    if (widgetId) {
                      (window as any).grecaptcha.reset(parseInt(widgetId));
                      console.log('reCAPTCHA reset');
                    } else {
                      // Try to find widget ID from iframe
                      const iframe = recaptchaDiv.querySelector('iframe');
                      if (iframe) {
                        const iframeId = iframe.getAttribute('id');
                        if (iframeId) {
                          const match = iframeId.match(/\d+/);
                          if (match) {
                            (window as any).grecaptcha.reset(parseInt(match[0]));
                            console.log('reCAPTCHA reset via iframe ID');
                          }
                        }
                      }
                    }
                  } catch (err) {
                    console.error('Error resetting reCAPTCHA:', err);
                  }
                }
              }
            }
          }
        };
        
        // Handle script load error
        script.onerror = () => {
          console.error('Form submission failed');
          delete (window as any)[callbackName];
          if (script.parentNode) {
            document.body.removeChild(script);
          }
          
          if (formContainer) {
            let errorContainer = formContainer.querySelector('.ml-form-error-message');
            if (!errorContainer) {
              errorContainer = document.createElement('div');
              errorContainer.className = 'ml-form-error-message';
              errorContainer.style.cssText = 'color: #ff0000; padding: 15px; margin: 15px 0; background: rgba(255,0,0,0.1); border: 1px solid #ff0000; border-radius: 4px; text-align: center; font-weight: bold;';
              const submitButton = form.querySelector('button[type="submit"]');
              if (submitButton && submitButton.parentNode) {
                submitButton.parentNode.insertBefore(errorContainer, submitButton);
              } else {
                form.appendChild(errorContainer);
              }
            }
            errorContainer.textContent = 'Si è verificato un errore. Riprova.';
          }
        };
        
        document.body.appendChild(script);
        
        // Also check for success after delays (fallback)
        setTimeout(() => checkSuccess(), 1500);
        setTimeout(() => checkSuccess(), 3000);
        setTimeout(() => checkSuccess(), 5000);
      }
    };

    // Use capture phase to intercept form submission
    document.addEventListener('submit', handleFormSubmit, true);

    // Prevent window.open calls that might open error pages
    const originalWindowOpen = window.open;
    window.open = function(...args: any[]) {
      console.log('window.open intercepted:', args);
      // Don't open new windows - errors should be shown inline
      return null;
    };

    return () => {
      window.removeEventListener('mailerlite-success', handleSuccess);
      document.removeEventListener('submit', handleFormSubmit, true);
      clearInterval(interval);
      observer.disconnect();
      // Restore original window.open
      window.open = originalWindowOpen;
    };
  }, []);

  // Load reCAPTCHA first, then MailerLite scripts
  useEffect(() => {
    // Load reCAPTCHA script FIRST and wait for it to load
    const recaptchaScriptExists = document.querySelector('script[src*="recaptcha/api.js"]');
    
    const loadRecaptcha = (): Promise<void> => {
      return new Promise((resolve) => {
        if (recaptchaScriptExists && (window as any).grecaptcha && (window as any).grecaptcha.ready) {
          // reCAPTCHA already loaded, render it
          setTimeout(() => {
            const formContainer = document.getElementById('mlb2-33749034');
            if (formContainer) {
              const recaptchaDiv = formContainer.querySelector('#recaptcha-33749034') || formContainer.querySelector('.g-recaptcha');
              if (recaptchaDiv && !recaptchaDiv.querySelector('iframe')) {
                try {
                  (window as any).grecaptcha.render(recaptchaDiv, {
                    sitekey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD'
                  });
                  console.log('reCAPTCHA rendered (already loaded)');
                } catch (e) {
                  console.error('Error rendering reCAPTCHA:', e);
                }
              }
            }
          }, 100);
          resolve();
          return;
        }

        const script2 = document.createElement('script');
        script2.src = 'https://www.google.com/recaptcha/api.js?render=explicit&onload=onRecaptchaLoad';
        script2.async = true;
        script2.defer = true;
        
        // Set up callback for when reCAPTCHA loads
        (window as any).onRecaptchaLoad = () => {
          console.log('reCAPTCHA loaded and ready');
          // Immediately try to render reCAPTCHA
          setTimeout(() => {
            const formContainer = document.getElementById('mlb2-33749034');
            if (formContainer) {
              const recaptchaDiv = formContainer.querySelector('#recaptcha-33749034') || formContainer.querySelector('.g-recaptcha');
              if (recaptchaDiv && (window as any).grecaptcha) {
                try {
                  (window as any).grecaptcha.render(recaptchaDiv, {
                    sitekey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD'
                  });
                  console.log('reCAPTCHA rendered on load');
                } catch (e) {
                  console.error('Error rendering reCAPTCHA on load:', e);
                }
              }
            }
          }, 100);
          resolve();
        };
        
        script2.onerror = () => {
          console.error('Failed to load reCAPTCHA');
          resolve(); // Continue anyway
        };
        document.head.appendChild(script2);
      });
    };

    // Load MailerLite scripts after reCAPTCHA
    loadRecaptcha().then(() => {
      // Check if scripts already exist
      const mailerLiteScriptExists = document.querySelector('script[src*="webforms.min.js"]');

      // Load MailerLite webforms script if not already loaded
      if (!mailerLiteScriptExists) {
        const script1 = document.createElement('script');
        script1.src = 'https://groot.mailerlite.com/js/w/webforms.min.js?v176e10baa5e7ed80d35ae235be3d5024';
        script1.async = true;
        script1.onload = () => {
          // Reinitialize forms after script loads
          setTimeout(() => {
            if ((window as any).ml && (window as any).ml('webforms', 'load', '33749034')) {
              console.log('MailerLite form initialized');
            }
          }, 500);
        };
        document.body.appendChild(script1);
      } else {
        // Script already exists, try to initialize form
        setTimeout(() => {
          if ((window as any).ml && (window as any).ml('webforms', 'load', '33749034')) {
            console.log('MailerLite form reinitialized');
          }
        }, 500);
      }

      // Fetch MailerLite form data
      fetch("https://assets.mailerlite.com/jsonp/851102/forms/171950215489651761/takel")
        .catch(() => {}); // Silently fail if fetch fails

      // Watch for reCAPTCHA div to be added to DOM
      const recaptchaObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === 1) { // Element node
                const element = node as HTMLElement;
                const recaptchaDiv = element.querySelector?.('#recaptcha-33749034') || 
                                     element.querySelector?.('.g-recaptcha') ||
                                     (element.id === 'recaptcha-33749034' ? element : null) ||
                                     (element.classList?.contains('g-recaptcha') ? element : null);
                
                if (recaptchaDiv && (window as any).grecaptcha && (window as any).grecaptcha.render) {
                  if (!recaptchaDiv.querySelector('iframe')) {
                    try {
                      const widgetId = (window as any).grecaptcha.render(recaptchaDiv, {
                        sitekey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD',
                        callback: () => {
                          console.log('reCAPTCHA verified');
                        },
                        'expired-callback': () => {
                          console.log('reCAPTCHA expired');
                        },
                        'error-callback': () => {
                          console.log('reCAPTCHA error');
                        }
                      });
                      (recaptchaDiv as any).setAttribute('data-widget-id', widgetId);
                      console.log('reCAPTCHA rendered via MutationObserver, widget ID:', widgetId);
                    } catch (e) {
                      console.error('Error rendering reCAPTCHA via MutationObserver:', e);
                    }
                  }
                }
              }
            });
          }
        });
      });

      // Start observing the form container for reCAPTCHA div
      const formContainer = document.getElementById('mlb2-33749034');
      if (formContainer) {
        recaptchaObserver.observe(formContainer, {
          childList: true,
          subtree: true
        });
      }

      // Reinitialize form after a delay to ensure DOM is ready
      const initTimer = setTimeout(() => {
        const formContainer = document.getElementById('mlb2-33749034');
        if (formContainer) {
          // Ensure form doesn't open in new window - check periodically
          const ensureFormTarget = () => {
            const form = formContainer.querySelector('form') as HTMLFormElement;
            if (form) {
              if (form.target === '_blank' || form.getAttribute('target') === '_blank') {
                form.target = '_self';
                form.removeAttribute('target');
                console.log('Form target fixed to _self');
              }
            }
          };
          
          // Check immediately and periodically
          ensureFormTarget();
          const targetCheckInterval = setInterval(() => {
            ensureFormTarget();
          }, 1000);
          
          // Stop checking after 10 seconds
          setTimeout(() => clearInterval(targetCheckInterval), 10000);
          
          // Check if MailerLite is loaded
          if ((window as any).ml) {
            try {
              (window as any).ml('webforms', 'load', '33749034');
              console.log('MailerLite form initialized successfully');
              
              // Ensure reCAPTCHA renders after form is initialized
              const renderRecaptcha = () => {
                const recaptchaDiv = formContainer.querySelector('#recaptcha-33749034') || formContainer.querySelector('.g-recaptcha');
                if (recaptchaDiv && (window as any).grecaptcha && (window as any).grecaptcha.render) {
                  // Check if already rendered
                  if (!recaptchaDiv.querySelector('iframe')) {
                    try {
                      const widgetId = (window as any).grecaptcha.render(recaptchaDiv, {
                        sitekey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD',
                        callback: () => {
                          console.log('reCAPTCHA verified');
                        },
                        'expired-callback': () => {
                          console.log('reCAPTCHA expired');
                        },
                        'error-callback': () => {
                          console.log('reCAPTCHA error');
                        }
                      });
                      (recaptchaDiv as any).setAttribute('data-widget-id', widgetId);
                      console.log('reCAPTCHA rendered successfully, widget ID:', widgetId);
                    } catch (e) {
                      console.error('Error rendering reCAPTCHA:', e);
                    }
                  } else {
                    console.log('reCAPTCHA already rendered');
                  }
                } else {
                  console.log('reCAPTCHA not ready yet', {
                    div: !!recaptchaDiv,
                    grecaptcha: !!(window as any).grecaptcha,
                    render: !!(window as any).grecaptcha?.render
                  });
                }
              };
              
              // Try rendering immediately and after delays
              setTimeout(renderRecaptcha, 100);
              setTimeout(renderRecaptcha, 500);
              setTimeout(renderRecaptcha, 1000);
              setTimeout(renderRecaptcha, 2000);
              setTimeout(renderRecaptcha, 3000);
            } catch (e) {
              console.error('Error initializing MailerLite form:', e);
            }
          } else {
            // Wait for MailerLite to load
            const checkML = setInterval(() => {
              if ((window as any).ml) {
                try {
                  (window as any).ml('webforms', 'load', '33749034');
                  console.log('MailerLite form initialized after wait');
                  
                  // Ensure reCAPTCHA renders
                  const renderRecaptcha = () => {
                    const recaptchaDiv = formContainer.querySelector('#recaptcha-33749034') || formContainer.querySelector('.g-recaptcha');
                    if (recaptchaDiv && (window as any).grecaptcha && (window as any).grecaptcha.render) {
                      if (!recaptchaDiv.querySelector('iframe')) {
                        try {
                          const widgetId = (window as any).grecaptcha.render(recaptchaDiv, {
                            sitekey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD',
                            callback: () => {
                              console.log('reCAPTCHA verified');
                            },
                            'expired-callback': () => {
                              console.log('reCAPTCHA expired');
                            },
                            'error-callback': () => {
                              console.log('reCAPTCHA error');
                            }
                          });
                          (recaptchaDiv as any).setAttribute('data-widget-id', widgetId);
                          console.log('reCAPTCHA rendered successfully, widget ID:', widgetId);
                        } catch (e) {
                          console.error('Error rendering reCAPTCHA:', e);
                        }
                      } else {
                        console.log('reCAPTCHA already rendered');
                      }
                    } else {
                      console.log('reCAPTCHA not ready yet');
                    }
                  };
                  
                  setTimeout(renderRecaptcha, 100);
                  setTimeout(renderRecaptcha, 500);
                  setTimeout(renderRecaptcha, 1000);
                  setTimeout(renderRecaptcha, 2000);
                  setTimeout(renderRecaptcha, 3000);
                  
                  clearInterval(checkML);
                } catch (e) {
                  console.error('Error initializing MailerLite form:', e);
                }
              }
            }, 500);
            
            // Stop checking after 10 seconds
            setTimeout(() => clearInterval(checkML), 10000);
          }
        }
      }, 1500);

      return () => {
        clearTimeout(initTimer);
        recaptchaObserver.disconnect();
      };
    });
  }, []);

  const mailerLiteFormHTML = `
    <style type="text/css">@import url("https://assets.mlcdn.com/fonts.css?version=1762785");</style>
    <style type="text/css">
    .ml-form-embedSubmitLoad {
      display: inline-block;
      width: 20px;
      height: 20px;
    }
    .g-recaptcha {
    transform: scale(1);
    -webkit-transform: scale(1);
    transform-origin: 0 0;
    -webkit-transform-origin: 0 0;
    height: ;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0,0,0,0);
      border: 0;
    }
    .ml-form-embedSubmitLoad:after {
      content: " ";
      display: block;
      width: 11px;
      height: 11px;
      margin: 1px;
      border-radius: 50%;
      border: 4px solid #fff;
    border-color: #ffffff #ffffff #ffffff transparent;
    animation: ml-form-embedSubmitLoad 1.2s linear infinite;
    }
    @keyframes ml-form-embedSubmitLoad {
      0% {
      transform: rotate(0deg);
      }
      100% {
      transform: rotate(360deg);
      }
    }
      #mlb2-33749034.ml-form-embedContainer {
        box-sizing: border-box;
        display: table;
        margin: 0 auto;
        position: static;
        width: 100% !important;
      }
      #mlb2-33749034.ml-form-embedContainer h4,
      #mlb2-33749034.ml-form-embedContainer p,
      #mlb2-33749034.ml-form-embedContainer span,
      #mlb2-33749034.ml-form-embedContainer button {
        text-transform: none !important;
        letter-spacing: normal !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper {
        background-color: #000000;
        border-width: 0px;
        border-color: transparent;
        border-radius: 4px;
        border-style: solid;
        box-sizing: border-box;
        display: inline-block !important;
        margin: 0;
        padding: 0;
        position: relative;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper.embedPopup,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper.embedDefault { width: 400px; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper.embedForm { max-width: 400px; width: 100%; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-align-left { text-align: left; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-align-center { text-align: center; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-align-default { display: table-cell !important; vertical-align: middle !important; text-align: center !important; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-align-right { text-align: right; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedHeader img {
        border-top-left-radius: 4px;
        border-top-right-radius: 4px;
        height: auto;
        margin: 0 auto !important;
        max-width: 100%;
        width: undefinedpx;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody {
        padding: 20px 20px 0 20px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody.ml-form-embedBodyHorizontal {
        padding-bottom: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent {
        text-align: left;
        margin: 0 0 20px 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent h4,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent h4 {
        color: #ffffff;
        font-family: 'Roboto', Arial, Helvetica, sans-serif;
        font-size: 50px;
        font-weight: 700;
        margin: 0 0 10px 0;
        text-align: center;
        word-break: break-word;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent p,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent p {
        color: #ffffff;
        font-family: 'Roboto', Arial, Helvetica, sans-serif;
        font-size: 24px;
        font-weight: 400;
        line-height: 30px;
        margin: 0 0 10px 0;
        text-align: center;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent ul,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent ol,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent ul,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent ol {
        color: #ffffff;
        font-family: 'Roboto', Arial, Helvetica, sans-serif;
        font-size: 24px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent ol ol,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent ol ol {
        list-style-type: lower-alpha;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent ol ol ol,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent ol ol ol {
        list-style-type: lower-roman;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent p a,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent p a {
        color: #000000;
        text-decoration: underline;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-block-form .ml-field-group {
        text-align: left!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-block-form .ml-field-group label {
        margin-bottom: 5px;
        color: #ffffff;
        font-size: 14px;
        font-family: 'Noto Sans', sans-serif;
        font-weight: bold; font-style: normal; text-decoration: none;;
        display: inline-block;
        line-height: 20px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedContent p:last-child,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-successBody .ml-form-successContent p:last-child {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody form {
        margin: 0;
        width: 100%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-formContent,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow {
        margin: 0 0 20px 0;
        width: 100%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow {
        float: left;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-formContent.horozintalForm {
        margin: 0;
        padding: 0 0 20px 0;
        width: 100%;
        height: auto;
        float: left;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow {
        margin: 0 0 10px 0;
        width: 100%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow.ml-last-item {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow.ml-formfieldHorizintal {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input {
        background-color: #ffffff !important;
        color: #000000 !important;
        border-color: #cccccc;
        border-radius: 4px !important;
        border-style: solid !important;
        border-width: 1px !important;
        font-family: 'Noto Sans', sans-serif;
        font-size: 14px !important;
        height: auto;
        line-height: 21px !important;
        margin-bottom: 0;
        margin-top: 0;
        margin-left: 0;
        margin-right: 0;
        padding: 10px 10px !important;
        width: 100% !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input::-webkit-input-placeholder,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow input::-webkit-input-placeholder { color: #000000; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input::-moz-placeholder,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow input::-moz-placeholder { color: #000000; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input:-ms-input-placeholder,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow input:-ms-input-placeholder { color: #000000; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input:-moz-placeholder,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow input:-moz-placeholder { color: #000000; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow textarea, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow textarea {
        background-color: #ffffff !important;
        color: #000000 !important;
        border-color: #cccccc;
        border-radius: 4px !important;
        border-style: solid !important;
        border-width: 1px !important;
        font-family: 'Noto Sans', sans-serif;
        font-size: 14px !important;
        height: auto;
        line-height: 21px !important;
        margin-bottom: 0;
        margin-top: 0;
        padding: 10px 10px !important;
        width: 100% !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::before {
          border-color: #cccccc!important;
          background-color: #ffffff!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow input.custom-control-input[type="checkbox"]{
        box-sizing: border-box;
        padding: 0;
        position: absolute;
        z-index: -1;
        opacity: 0;
        margin-top: 5px;
        margin-left: -1.5rem;
        overflow: visible;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::before {
        border-radius: 4px!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow input[type=checkbox]:checked~.label-description::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox input[type=checkbox]:checked~.label-description::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-input:checked~.custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-input:checked~.custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox input[type=checkbox]:checked~.label-description::after {
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3e%3cpath fill='%23fff' d='M6.564.75l-3.59 3.612-1.538-1.55L0 4.26 2.974 7.25 8 2.193z'/%3e%3c/svg%3e");
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-input:checked~.custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-input:checked~.custom-control-label::after {
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e");
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-input:checked~.custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-input:checked~.custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-input:checked~.custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-input:checked~.custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox input[type=checkbox]:checked~.label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox input[type=checkbox]:checked~.label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow input[type=checkbox]:checked~.label-description::before  {
          border-color: #ffffff!important;
          background-color: #ef00ff!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-label::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-label::after {
           top: 2px;
           box-sizing: border-box;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::after {
           top: 0px!important;
           box-sizing: border-box!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::after {
        top: 0px!important;
           box-sizing: border-box!important;
      }
       #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::after {
            top: 0px!important;
            box-sizing: border-box!important;
            position: absolute;
            left: -1.5rem;
            display: block;
            width: 1rem;
            height: 1rem;
            content: "";
       }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::before {
        top: 0px!important;
        box-sizing: border-box!important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .custom-control-label::before {
          position: absolute;
          top: 4px;
          left: -1.5rem;
          display: block;
          width: 16px;
          height: 16px;
          pointer-events: none;
          content: "";
          background-color: #ffffff;
          border: #adb5bd solid 1px;
          border-radius: 50%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .custom-control-label::after {
          position: absolute;
          top: 2px!important;
          left: -1.5rem;
          display: block;
          width: 1rem;
          height: 1rem;
          content: "";
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::before, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::before {
          position: absolute;
          top: 4px;
          left: -1.5rem;
          display: block;
          width: 16px;
          height: 16px;
          pointer-events: none;
          content: "";
          background-color: #ffffff;
          border: #adb5bd solid 1px;
          border-radius: 50%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::after {
          position: absolute;
          top: 0px!important;
          left: -1.5rem;
          display: block;
          width: 1rem;
          height: 1rem;
          content: "";
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::after {
          position: absolute;
          top: 0px!important;
          left: -1.5rem;
          display: block;
          width: 1rem;
          height: 1rem;
          content: "";
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .custom-radio .custom-control-label::after {
          background: no-repeat 50%/50% 50%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .custom-checkbox .custom-control-label::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-interestGroupsRow .ml-form-interestGroupsRowCheckbox .label-description::after, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description::after {
          background: no-repeat 50%/50% 50%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-control, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-control {
        position: relative;
        display: block;
        min-height: 1.5rem;
        padding-left: 1.5rem;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-input, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-input, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-input, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-input {
          position: absolute;
          z-index: -1;
          opacity: 0;
          box-sizing: border-box;
          padding: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-radio .custom-control-label, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-radio .custom-control-label, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-checkbox .custom-control-label, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-checkbox .custom-control-label {
          color: #ffffff;
          font-size: 12px!important;
          font-family: 'Noto Sans', sans-serif;
          line-height: 22px;
          margin-bottom: 0;
          position: relative;
          vertical-align: top;
          font-style: normal;
          font-weight: 700;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-fieldRow .custom-select, #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow .custom-select {
        background-color: #ffffff !important;
        color: #000000 !important;
        border-color: #cccccc;
        border-radius: 4px !important;
        border-style: solid !important;
        border-width: 1px !important;
        font-family: 'Noto Sans', sans-serif;
        font-size: 14px !important;
        line-height: 20px !important;
        margin-bottom: 0;
        margin-top: 0;
        padding: 10px 28px 10px 12px !important;
        width: 100% !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
        height: auto;
        display: inline-block;
        vertical-align: middle;
        background: url('https://assets.mlcdn.com/ml/images/default/dropdown.svg') no-repeat right .75rem center/8px 10px;
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow {
        height: auto;
        width: 100%;
        float: left;
      }
      .ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-input-horizontal { width: 70%; float: left; }
      .ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-button-horizontal { width: 30%; float: left; }
      .ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-button-horizontal.labelsOn { padding-top: 25px;  }
      .ml-form-formContent.horozintalForm .ml-form-horizontalRow .horizontal-fields { box-sizing: border-box; float: left; padding-right: 10px;  }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow input {
        background-color: #ffffff;
        color: #000000;
        border-color: #cccccc;
        border-radius: 4px;
        border-style: solid;
        border-width: 1px;
        font-family: 'Noto Sans', sans-serif;
        font-size: 14px;
        line-height: 20px;
        margin-bottom: 0;
        margin-top: 0;
        padding: 10px 10px;
        width: 100%;
        box-sizing: border-box;
        overflow-y: initial;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow button {
        background-color: #298CBE !important;
        border-color: #298CBE;
        border-style: solid;
        border-width: 1px;
        border-radius: 4px;
        box-shadow: none;
        color: #ffffff !important;
        cursor: pointer;
        font-family: 'Open Sans', Arial, Helvetica, sans-serif;
        font-size: 14px !important;
        font-weight: 700;
        line-height: 20px;
        margin: 0 !important;
        padding: 10px !important;
        width: 100%;
        height: auto;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-horizontalRow button:hover {
        background-color: #7DC6E6 !important;
        border-color: #7DC6E6 !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow input[type="checkbox"] {
        box-sizing: border-box;
        padding: 0;
        position: absolute;
        z-index: -1;
        opacity: 0;
        margin-top: 5px;
        margin-left: -1.5rem;
        overflow: visible;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow .label-description {
        color: #ffffff;
        display: block;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        text-align: left;
        margin-bottom: 0;
        position: relative;
        vertical-align: top;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow label {
        font-weight: normal;
        margin: 0;
        padding: 0;
        position: relative;
        display: block;
        min-height: 24px;
        padding-left: 24px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow label a {
        color: #ffffff;
        text-decoration: underline;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow label p {
        color: #ffffff !important;
        font-family: 'Noto Sans', sans-serif !important;
        font-size: 12px !important;
        font-weight: normal !important;
        line-height: 18px !important;
        padding: 0 !important;
        margin: 0 5px 0 0 !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow label p:last-child {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedSubmit {
        margin: 0 0 20px 0;
        float: left;
        width: 100%;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedSubmit button {
        background-color: #298CBE !important;
        border: none !important;
        border-radius: 4px !important;
        box-shadow: none !important;
        color: #ffffff !important;
        cursor: pointer;
        font-family: 'Open Sans', Arial, Helvetica, sans-serif !important;
        font-size: 14px !important;
        font-weight: 700 !important;
        line-height: 21px !important;
        height: auto;
        padding: 10px !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedSubmit button.loading {
        display: none;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedSubmit button:hover {
        background-color: #7DC6E6 !important;
      }
      .ml-subscribe-close {
        width: 30px;
        height: 30px;
        background: url('https://assets.mlcdn.com/ml/images/default/modal_close.png') no-repeat;
        background-size: 30px;
        cursor: pointer;
        margin-top: -10px;
        margin-right: -10px;
        position: absolute;
        top: 0;
        right: 0;
      }
      .ml-error input, .ml-error textarea, .ml-error select {
        border-color: red!important;
      }
      .ml-error .custom-checkbox-radio-list {
        border: 1px solid red !important;
        border-radius: 4px;
        padding: 10px;
      }
      .ml-error .label-description,
      .ml-error .label-description p,
      .ml-error .label-description p a,
      .ml-error label:first-child {
        color: #ff0000 !important;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow.ml-error .label-description p,
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-checkboxRow.ml-error .label-description p:first-letter {
        color: #ff0000 !important;
      }
      @media only screen and (max-width: 400px){
        .ml-form-embedWrapper.embedDefault, .ml-form-embedWrapper.embedPopup { width: 100%!important; }
        .ml-form-formContent.horozintalForm { float: left!important; }
        .ml-form-formContent.horozintalForm .ml-form-horizontalRow { height: auto!important; width: 100%!important; float: left!important; }
        .ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-input-horizontal { width: 100%!important; }
        .ml-form-formContent.horozintalForm .ml-form-horizontalRow .ml-input-horizontal > div { padding-right: 0px!important; padding-bottom: 10px; }
        .ml-form-formContent.horozintalForm .ml-button-horizontal { width: 100%!important; }
        .ml-form-formContent.horozintalForm .ml-button-horizontal.labelsOn { padding-top: 0px!important; }
      }
    </style>
    <style type="text/css">
      @media only screen and (max-width: 400px) {
         .ml-form-formContent.horozintalForm .ml-form-horizontalRow .horizontal-fields {
          margin-bottom: 10px !important;
          width: 100% !important;
        }
      }
    </style>
    <style type="text/css">
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions { text-align: left; float: left; width: 100%; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent {
        margin: 0 0 15px 0;
        text-align: left;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent.horizontal {
        margin: 0 0 15px 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent h4 {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        font-weight: 700;
        line-height: 18px;
        margin: 0 0 10px 0;
        word-break: break-word;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent p {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        line-height: 18px;
        margin: 0 0 10px 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent.privacy-policy p {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        line-height: 22px;
        margin: 0 0 10px 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent.privacy-policy p a {
        color: #ffffff;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent.privacy-policy p:last-child {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent p a {
        color: #000000;
        text-decoration: underline;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent p:last-child { margin: 0 0 15px 0; }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptions {
        margin: 0;
        padding: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox {
        margin: 0 0 10px 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox:last-child {
        margin: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox label {
        font-weight: normal;
        margin: 0;
        padding: 0;
        position: relative;
        display: block;
        min-height: 24px;
        padding-left: 24px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .label-description {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        line-height: 18px;
        text-align: left;
        margin-bottom: 0;
        position: relative;
        vertical-align: top;
        font-style: normal;
        font-weight: 700;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox .description {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 12px;
        font-style: italic;
        font-weight: 400;
        line-height: 18px;
        margin: 5px 0 0 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsOptionsCheckbox input[type="checkbox"] {
        box-sizing: border-box;
        padding: 0;
        position: absolute;
        z-index: -1;
        opacity: 0;
        margin-top: 5px;
        margin-left: -1.5rem;
        overflow: visible;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedMailerLite-GDPR {
        padding-bottom: 20px;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedMailerLite-GDPR p {
        color: #ffffff;
        font-family: 'Noto Sans', sans-serif;
        font-size: 10px;
        line-height: 14px;
        margin: 0;
        padding: 0;
      }
      #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedMailerLite-GDPR p a {
        color: #ffffff;
        text-decoration: underline;
      }
      @media (max-width: 768px) {
        #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedPermissionsContent p {
          font-size: 12px !important;
          line-height: 18px !important;
        }
        #mlb2-33749034.ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody .ml-form-embedPermissions .ml-form-embedMailerLite-GDPR p {
          font-size: 10px !important;
          line-height: 14px !important;
        }
      }
    </style>
    <div id="mlb2-33749034" class="ml-form-embedContainer ml-subscribe-form ml-subscribe-form-33749034">
      <div class="ml-form-align-center ">
        <div class="ml-form-embedWrapper embedForm">
          <div class="ml-form-embedBody ml-form-embedBodyHorizontal row-form">
            <div class="ml-form-embedContent" style="margin-bottom: 0px; ">
            </div>
            <form class="ml-block-form" action="https://assets.mailerlite.com/jsonp/851102/forms/171950215489651761/subscribe" data-code="" method="post">
              <div class="ml-form-formContent">
                <div class="ml-form-fieldRow ">
                  <div class="ml-field-group ml-field-name ml-validate-required">
                    <label>Nome</label>
                    <input aria-label="name" aria-required="true" type="text" class="form-control" data-inputmask="" name="fields[name]" placeholder="" autocomplete="given-name">
                  </div>
                </div><div class="ml-form-fieldRow ">
                  <div class="ml-field-group ml-field-last_name ml-validate-required">
                    <label>Cognome</label>
                    <input aria-label="last_name" aria-required="true" type="text" class="form-control" data-inputmask="" name="fields[last_name]" placeholder="" autocomplete="family-name">
                  </div>
                </div><div class="ml-form-fieldRow ">
                  <div class="ml-field-group ml-field-company ml-validate-required">
                    <label>Azienda</label>
                    <input aria-label="company" aria-required="true" type="text" class="form-control" data-inputmask="" name="fields[company]" placeholder="" autocomplete="">
                  </div>
                </div><div class="ml-form-fieldRow ">
                  <div class="ml-field-group ml-field-email ml-validate-email ml-validate-required">
                    <label>Email</label>
                    <input aria-label="email" aria-required="true" type="email" class="form-control" data-inputmask="" name="fields[email]" placeholder="" autocomplete="email">
                  </div>
                </div><div class="ml-form-fieldRow ">
                  <div class="ml-field-group ml-field-phone ml-validate-required">
                    <label>Telefono</label>
                    <input aria-label="phone" aria-required="true" type="text" class="form-control" data-inputmask="" name="fields[phone]" placeholder="" autocomplete="">
                  </div>
                </div><div class="ml-form-fieldRow ml-last-item">
                  <div class="ml-field-group ml-field-country ml-validate-required">
                    <label>A quale servizio sei interessato?</label>
                    <select class="custom-select" name="fields[country]" aria-label="country" aria-required="true">
                      <option value="">-</option>
                      <option>Outsourcing forza Vendite</option>
                      <option>Outsourcing Marketing</option>
                      <option>Telemarketing e teleselling</option>
                      <option>Servizi di consulenza strategica</option>
                      <option>Siti internet/App</option>
                      <option>Automazioni AI</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="ml-form-embedPermissions" style="">
                <div class="ml-form-embedPermissionsContent horizontal">
                  <h4>Marketing Permissions</h4>
                  <p>Le informazioni che fornisci in questo modulo verranno utilizzate solo per fornirti aggiornamenti e marketing personalizzato. La tua privacy è importante per noi!<br>Per favore, facci sapere come preferiresti rimanere in contatto:</p>
                  <div class="ml-form-embedPermissionsOptions">
                    <div class="ml-form-embedPermissionsOptionsCheckbox">
                      <label>
                        <input type="checkbox" name="gdpr[]" value="Email" xp-if="gdpr.title">
                        <div class="label-description">Email</div>
                      </label>
                      <div class="description" xp-if="gdpr.description">Ti invieremo occasionalmente e-mail riguardo promozioni, nuovi prodotti e aggiornamenti importanti per tenerti nel giro.</div>
                    </div>
                  </div>
                </div>
                <div class="ml-form-embedMailerLite-GDPR">
                  <p>Cliccando qui sotto per inviare questo modulo, riconosci che le informazioni che fornisci saranno trattate in conformità con la nostra Privacy Policy.</p>
                </div>
              </div>
              <div class="ml-form-checkboxRow ml-validate-required">
                <label class="checkbox">
                  <input type="checkbox">
                  <div class="label-description">
                    <p>Acconsenti a ricevere notizie e aggiornamenti.</p>
                  </div>
                </label>
              </div>
              <div class="ml-form-recaptcha ml-validate-required" style="float: left;">
                <style type="text/css">
                  .ml-form-recaptcha {
                    margin-bottom: 20px;
                  }
                  .ml-form-recaptcha.ml-error iframe {
                    border: solid 1px #ff0000;
                  }
                  @media screen and (max-width: 480px) {
                    .ml-form-recaptcha {
                      width: 220px!important
                    }
                    .g-recaptcha {
                      transform: scale(0.78);
                      -webkit-transform: scale(0.78);
                      transform-origin: 0 0;
                      -webkit-transform-origin: 0 0;
                    }
                  }
                </style>
                <div id="recaptcha-33749034" class="g-recaptcha" data-sitekey="6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD"></div>
              </div>
              <input type="hidden" name="ml-submit" value="1">
              <div class="ml-form-embedSubmit">
                <button type="submit" class="primary">Richiedi Maggiori Informazioni</button>
                <button disabled="disabled" style="display: none;" type="button" class="loading">
                  <div class="ml-form-embedSubmitLoad"></div>
                  <span class="sr-only">Loading...</span>
                </button>
              </div>
              <input type="hidden" name="anticsrf" value="true">
            </form>
          </div>
          <div class="ml-form-successBody row-success" style="display: none">
            <div class="ml-form-successContent">
              <h4>grazie per aver compilato il form</h4>
              <p>Una persona del mio Team ti contatterà presto.<br>Nel frattempo riceverai un piccolo questionario.<br>Compilalo con attenzione, mi servirà per capire meglio come posso esserti utile.<br>Al termine riceverai il mio libro.<br>A presto.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <script>
      function ml_webform_success_33749034() {
        console.log('MailerLite success callback executed');
        // Trigger custom success handler to show thank you message
        if (window.dispatchEvent) {
          window.dispatchEvent(new CustomEvent('mailerlite-success'));
        }
        // Also trigger via window property for React to detect
        if (window) {
          (window as any).__mailerliteFormSubmitted = true;
        }
        // Don't redirect - show thank you message instead
        // Commented out redirect to keep user on page
        // try {
        //   window.top.location.href = 'https://marco-ferrario.it/thank-you-page/';
        // } catch (e) {
        //   window.location.href = 'https://marco-ferrario.it/thank-you-page/';
        // }
      }
    </script>
  `;

  return (
    <>
      <section id="cta" className="py-24 gradient-primary relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT COLUMN - Existing Content */}
            <div className="text-primary-foreground lg:text-left text-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Prenota ora il tuo pacchetto<br />
                <span className="relative inline-block">Telemarketing On Demand
                  <span className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-white/30 via-white/50 to-transparent -z-10"></span>
                </span>
              </h2>
              <p className="text-xl mb-4 opacity-90">
                🟡 Posti limitati. Offerta attiva solo per il Black Friday.
              </p>
            </div>

            {/* RIGHT COLUMN - MailerLite Form or Thank You Message */}
            <div className="flex justify-center lg:justify-end">
              {formSubmitted ? (
                <div className="w-full max-w-md bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20 text-center">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Grazie!
                  </h3>
                  <p className="text-lg text-white/90 mb-2">
                    Il tuo messaggio è stato inviato con successo.
                  </p>
                  <p className="text-base text-white/80">
                    Una persona del nostro team ti contatterà presto.
                  </p>
                </div>
              ) : (
                <div 
                  ref={formContainerRef}
                  className="w-full max-w-md"
                  dangerouslySetInnerHTML={{ __html: mailerLiteFormHTML }}
                />
              )}
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default CTA;
