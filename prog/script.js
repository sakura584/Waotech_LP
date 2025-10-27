function waitAnimationEnd(element) {
    return new Promise(resolve =>{
        element.addEventListener('transitionend',function handler(){
            element.removeEventListener('transitionend',handler);
            resolve();
        },{once: true});
    });
}

function delay(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}


document.addEventListener('DOMContentLoaded', async function() {
    //back-text-animation-mgmt
    const targetSections = ['LV'];
    const backgroundText = document.querySelector('.back-text');
    const backTextOptions = {
        root: null,
        threshold: 0.5
    };

    const backTextCallback = (entries) => {
        entries.forEach(entry => {
            const sectionId = entry.target.id;

            if(targetSections.includes(sectionId)){
                if(entry.isIntersecting){
                    backgroundText.classList.add('none');
                }else{
                    backgroundText.classList.remove('none');
                }
            }
        });
    };

    const backTextObserver = new IntersectionObserver(backTextCallback, backTextOptions);

    targetSections.forEach(id => {
        const section = document.getElementById(id);
        if(section){
            backTextObserver.observe(section);
        }
     });

    //details-grad-mgmt
    const elementsToAnimate = document.querySelectorAll('.event-element');
    const gradOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.5
    };

    const gradObserver = new IntersectionObserver((entries, observer) => { 
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parentElement = entry.target;
                const childrenToAnimate = parentElement.querySelectorAll('.details-grad');

                childrenToAnimate.forEach((child) => {
                    child.classList.add('is-visible');
                });
                observer.unobserve(parentElement);
            }
        });
    }, gradOptions);

    elementsToAnimate.forEach(element => {
        gradObserver.observe(element);
    });


    //section-title-mgmt
    const sectionTitles = document.querySelectorAll('.section-title');

    const titleOptions = {
        root:null,
        rootMargin: '0px 0px -3% 0px',
        threshold: 0,
    }

    const titleObserverCallback = (entries, observer) =>{
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('is-visible');
                entry.target.classList.remove('is-hidden');

                const currentSection = entry.target.closest('section');
                const fadeContainer = currentSection ? currentSection.querySelector('.fade-container'): null;

                if(fadeContainer){
                    delay(500).then(() => {
                        fadeContainer.classList.add('fade-in');
                    });
                }

                observer.unobserve(entry.target);
            }
        })
    }

    const titleObserver = new IntersectionObserver(titleObserverCallback, titleOptions);

    sectionTitles.forEach(title => {
        if (title.closest('section').id !== 'VibeCoding') { 
            title.classList.add('is-hidden')}

        const rect = title.getBoundingClientRect();
        const isVisibleOnLoad = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisibleOnLoad) {
            title.classList.add('is-visible');
            title.classList.remove('is-hidden');

            const currentSection = title.closest('section');
            const fadeContainer = currentSection ? currentSection.querySelector('.fade-container'): null;

            if(fadeContainer){
                delay(500).then(() => {
                    fadeContainer.classList.add('fade-in');
                });
            }
            
        } else {
            titleObserver.observe(title); 
        }
        
    });


    //LV-mgmt
    const lvtarget = document.querySelector('#LV');

    const lvOptions = {
        root: null,
        rootMargin: '0px 0px -20% 0px',
        threshold: 0,
    }

    const lvObserverCallback = (entries, observer) =>{
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        })
    }

    const lvObserver = new IntersectionObserver(lvObserverCallback, lvOptions);

    if(lvtarget){
        lvObserver.observe(lvtarget)
    }

    //hamburger-mgmt 
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.site-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('is-active');
        
        menu.classList.toggle('is-open');
    });


    //reco-tips-button-mgmt
    const list = document.querySelector('.reco-tips-list');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const tips = document.querySelectorAll('.reco-tips');

    if (tips.length === 0) return;

    const totalTips = tips.length;//.lengthは配列の要素数らしい
    const tipWidth = tips[0].offsetWidth; //offsetWidthで要素の横幅げっと

    function updateButtonState() {
        //scrollLeftが現在のスクロール位置。一枚の幅で割って四捨五入して現在表示のスライドのインデックス確認
        const currentIndex = Math.round(list.scrollLeft / tipWidth);
        
        if (currentIndex === 0) {
            prevButton.classList.add('disabled-button');
        } else {
            prevButton.classList.remove('disabled-button');
        }

        if (currentIndex === totalTips - 1) {
            nextButton.classList.add('disabled-button');
        } else {

            nextButton.classList.remove('disabled-button');
        }
    }

    updateButtonState();
    nextButton.addEventListener('click', function() {
        list.scrollLeft += tipWidth;
        setTimeout(updateButtonState, 450); //スクロールアニメーション終了の待機
    });

    prevButton.addEventListener('click', function() {
        list.scrollLeft -= tipWidth;
        setTimeout(updateButtonState, 450); 
    });

    list.addEventListener('scroll', function() {
        updateButtonState();
    });//指でのスワイプにも対応

    //faq-mgmt
    const questions = document.querySelectorAll('.question');
    
    questions.forEach(q => {
        q.addEventListener('click', function() {
            const item = this.closest('.question-item');
            const answerContent = item ? item.querySelector('.answer-content') : null;

            if (item) {
                item.classList.toggle('open');
            }

            if (answerContent) {
                answerContent.classList.toggle('open');
            }
        });
    });

    //FV-mgmt
    const vibeCodingTitle = document.querySelector('#VibeCoding .section-title');
    
    if (vibeCodingTitle) {
        vibeCodingTitle.classList.add('is-hidden');
    }

    const titleArea = document.querySelector('.title-area');
    const qArea = document.querySelector('.q-area');
    const aArea = document.querySelector('.a-area');



    if(qArea){qArea.classList.add('fade-in-up');
    await waitAnimationEnd(qArea); 
    await delay(800);;
    }

    if(aArea){aArea.classList.add('fade-in'); 
    await waitAnimationEnd(aArea)
    await delay(500)
    }    
    
    if(titleArea){titleArea.classList.add('fade-in'); 
    await waitAnimationEnd(titleArea);
    }

    if (vibeCodingTitle) {
        vibeCodingTitle.classList.add('is-visible');
        vibeCodingTitle.classList.remove('is-hidden');
        
        const vibeCodingContainer = vibeCodingTitle.closest('section').querySelector('.fade-container');
        if(vibeCodingContainer){
            delay(500).then(() => {
                vibeCodingContainer.classList.add('fade-in');
            });
        }
    }

});




