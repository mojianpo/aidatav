import anime from 'animejs'
import { Base64 } from 'js-base64'
import { Particles } from './particles.js'

function animeRun (dom, animateOption) {
  anime.remove(dom)
  dom.setAttribute('style', '')
  let yun = dom.querySelector('.yun-container')
  if (yun) {
    dom.removeChild(yun)
  }

  if (animateOption.animateName === 'animate1') {
    anime({
      targets: dom,
      duration: animateOption.entryTime * 1000,
      delay: animateOption.delayTime * 1000,
      easing: 'linear',
      loop: animateOption.isLoop,
      keyframes: [
        {
          scale: 1,
          opacity: 1
        },
        {
          scale: 0,
          opacity: 0
        },
        {
          scale: 1,
          opacity: 1
        }
      ]
    })
  } else if (animateOption.animateName === 'animate2') {
    anime({
      targets: dom,
      duration: animateOption.entryTime * 1000,
      delay: animateOption.delayTime * 1000,
      loop: animateOption.isLoop,
      easing: 'linear',
      rotate: '1turn',
      keyframes: [

      ]
    })
  } else if (animateOption.animateName === 'animate3') {
    anime({
      targets: dom,
      duration: animateOption.entryTime * 1000,
      delay: animateOption.delayTime * 1000,
      loop: animateOption.isLoop,
      easing: 'linear',
      direction: 'alternate',
      keyframes: [
        {
          opacity: 1
        },
        {
          opacity: 0.3
        },
        {
          opacity: 1
        }
      ]
    })
  } else if (animateOption.animateName === 'animate4') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div><div class="line-fs ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate5') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="circlebg ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate6') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let h = `<div class="pattern0 fireworks ${css} fire0">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern1 fireworks ${css} fire1">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern2 fireworks ${css} fire2">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern3 fireworks ${css} fire3">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern4 fireworks ${css} fire4">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern5 fireworks ${css} fire5">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern6 ${css} fire6">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern7 fireworks ${css} fire7">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern8 fireworks ${css} fire8">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern9 ${css} fire9">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>
            <div class="pattern10 fireworks ${css} fire10">
              <div class="ring_1"></div>
              <div class="ring_2"></div>
            </div>`
    yun.innerHTML = h
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate7') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="mapqiubg ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate8') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="xuanzhuanbg ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate9') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="scalebg ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate10') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="saomiao ${css}"></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate11') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="dipan ${css}"><div class="dipan-1"></div> <div class="dipan-2"></div> <div class="dipan-3"></div> <div class="dipan-4"></div> <div class="dipan-5"></div><div class="dipan-6"></div> <div class="dipan-7"></div> <div class="dipan-8"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate12') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="dp-container ${css}"><div class="dp-00"></div><div class="dp-01"></div><div class="dp-02"></div><div class="dp-04"></div><div class="dp-06"></div><div class="dp-07"></div><div class="dp-08"></div><div class="dp-09"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate13') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="zhuanquan ${css}"><div class="zhuanquan1"></div><div class="zhuanquan2"></div><div class="zhuanquan3"></div><div class="zhuanquan4"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate14') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="zhengzhuan ${css}"><div class="zhengzhuan1 ${css}"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate15') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    let cs0 = 'zhuansao0' + (animateOption.animateSubName || 'blue')
    let cs1 = 'zhuansao1' + (animateOption.animateSubName || 'blue')
    let cs2 = 'zhuansao2' + (animateOption.animateSubName || 'blue')
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="zhuansao ${css}"><div class="${cs0} "></div><div class="${cs1} ${css}"></div><div class="${cs2} ${css}"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate16') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let duan = '<div class="shangxiayundong0"></div><div class="shangxiayundong1">'
    if (animateOption.animateSubName === 'simple') {
      duan = '<div class="shangxiayundong0" style="opacity: 0;"></div><div class="shangxiayundong1" style="opacity: 0;">'
    }
    let style = ''
    if (animateOption.animateSubName) {
      style = animateOption.animateSubName || ''
      if (typeof style === 'string' || typeof style === 'number' || typeof style === 'boolean') {
      } else {
        style = JSON.stringify(style)
      }
    }
    yun.innerHTML = `<div class="shangxiayundong ${css}" style="${style}"><div class="shangxiayundongdot0"></div><div class="shangxiayundongdot0"></div><div class="shangxiayundongdot0"></div><div class="shangxiayundongdot0"></div>${duan}</div><div class="shangxiayundong2"></div><div class="shangxiayundong3"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate17') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="xianquan ${css}"><div class="xianquan1 ${css}" ></div><div class="xianquan2 ${css}"></div><div class="xianquan3 ${css}"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate18') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    let color = '#74F4F8'
    if (animateOption.animateSubName) {
      if (animateOption.animateSubName.color) {
        color = animateOption.animateSubName.color
      } else {
        color = animateOption.animateSubName
      }
    }

    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = ` <div style="transform: scale(0.85);width:100%;height:100%;position: relative;overflow: hidden; display: inline-flex;flex-direction: row;justify-content: center;flex-wrap: wrap;align-items: center;" > <div class="${css}" style="width: 100%;height: 100%;border: 0px solid ${color};border-radius: 50%;box-shadow: ${color} 0px 0px 10px 5px inset;opacity: 0;position: absolute;z-index: 1;animation: 1s ease-out 0s infinite normal none running warn;"></div>
    <div class="${css}" style=" width: 100%;height: 100%;border: 0px solid ${color}; border-radius: 50%; box-shadow: ${color} 0px 0px 10px 5px inset;opacity: 0; position: absolute;z-index: 2;animation: 1s ease-out 0s infinite normal none running warn1;"></div>
    <div class="${css}" style=" border: 2px solid ${color}; border-radius: 50%; box-shadow: ${color} 0px 0px 10px 5px inset;background-color: transparent; display: flex;  flex-direction: column; justify-content: center;position: relative; z-index: 3; width: 60%; height: 60%;"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate19') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="wuqi ${css}"><div class="wuqi0" style="background-image: url(${window.g.vue_app_media_api}/global/img/wuqi.png);"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate20') {
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    yun.innerHTML = `<div class="ddipan ${css}"><div class="dipan-bg"></div><div class="dipan-bg0"></div></div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate21') {
    let width = dom.offsetWidth
    if (dom.offsetHeight < width) {
      width = dom.offsetHeight
    }
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let st = ' left: 40%;'
    if (animateOption.animateSubName) {
      st = animateOption.animateSubName
    }
    let color = 'rgba(59,139,255,1)'
    let bg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="108px" height="165px" viewBox="0 0 108 165" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>光线</title>
    <defs>
        <linearGradient x1="50.0260515%" y1="0%" x2="49.9739485%" y2="50%" id="linearGradient-1">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="99.9918051%"></stop>
        </linearGradient>
        <linearGradient x1="50.162822%" y1="0%" x2="49.837178%" y2="50%" id="linearGradient-2">
            <stop stop-color="${color}" offset="0%"></stop>
            <stop stop-color="${color}" stop-opacity="0" offset="99.9918051%"></stop>
        </linearGradient>
    </defs>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="数据资源中心" transform="translate(-1756.000000, -459.000000)">
            <g id="光线" transform="translate(1756.000000, 459.000000)">
                <polygon id="矩形备份-25" fill="url(#linearGradient-1)" opacity="0.6" points="19.2459292 103.166667 19.2459292 59.3571429 19.7540708 59.3571429 19.7540708 103.166667"></polygon>
                <polygon id="矩形备份-31" fill="url(#linearGradient-1)" opacity="0.573428199" points="92.2459292 86.7380952 92.2459292 42.9285714 92.7540708 42.9285714 92.7540708 86.7380952"></polygon>
                <polygon id="矩形备份-28" fill="url(#linearGradient-2)" opacity="0.529436384" points="42.7459292 56.0714286 42.7459292 38.547619 43.2540708 38.547619 43.2540708 56.0714286"></polygon>
                <polygon id="矩形备份-29" fill="url(#linearGradient-2)" opacity="0.553199405" points="61.7459292 87.8333333 61.7459292 70.3095238 62.2540708 70.3095238 62.2540708 87.8333333"></polygon>
                <polygon id="矩形备份-32" fill="url(#linearGradient-2)" points="81.7459292 97.6904762 81.7459292 80.1666667 82.2540708 80.1666667 82.2540708 97.6904762"></polygon>
                <polygon id="矩形备份-30" fill="url(#linearGradient-2)" points="42.7459292 106.452381 42.7459292 88.9285714 43.2540708 88.9285714 43.2540708 106.452381"></polygon>
            </g>
        </g>
    </g>
</svg>`
    bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)

    yun.innerHTML = `<div class="bottomQuan-container" style="width: 100%; height: 100%; overflow: hidden;position: relative;opacity: 0.8;">
    <div class="bottomQuan-rotateBox ${css}" style="width: 40%; bottom: 20%; transform: rotate3d(1, 0, 0, 65deg);z-index: 0;${st}">

            <div class="bottomQuan-layout-box" style="transform: translateX(-50%); ">
                <div class="bottomQuan-level-box-firstLevel" style="transform: translateY(-61.82%)">
                    <div class="bottomQuan-level-rotateBox bottomQuan-firstLevel firstLevel-theme1" style="width:${width * 0.7}px;height: ${width * 0.7}px;"></div>
                </div>
            </div>


            <div class="bottomQuan-layout-box" style="transform: translateX(-50%); ">
                <div class="bottomQuan-level-box-secondLevel" style="transform: translateY(-68%)">
                    <div class="bottomQuan-level-rotateBox bottomQuan-secondLevel secondLevel-theme1" style="width:${width * 0.7 * 0.65}px;height: ${width * 0.7 * 0.65}px;"></div>
                </div>
            </div>


            <div class="bottomQuan-layout-box" style="transform: translateX(-50%); ">
                <div class="bottomQuan-level-box-thirdLevel" style="transform: translateY(-65%)">
                    <div class="bottomQuan-level-rotateBox bottomQuan-thirdLevel thirdLevel-theme1" style="width:${width * 0.7 * 0.65 * 0.65}px;height: ${width * 0.7 * 0.65 * 0.65}px;"></div>
                </div>
            </div>


            <div class="bottomQuan-layout-box" style="transform: translateX(-50%); ">
                <div class="bottomQuan-level-box-fourthLevel" style="transform: translateY(-64%)">
                    <div class="bottomQuan-level-rotateBox bottomQuan-fourthLevel fourthLevel-theme1" style="width:${width * 0.7 * 0.65 * 0.65 * 0.65}px;height: ${width * 0.7 * 0.65 * 0.65 * 0.65}px;"></div>
                </div>
            </div>

        </div>
        <div class="bottomQuan-lightBackGroud" style="${st}">
            <div class="bottomQuan-linebg" style="border-image:url('${bg}') 1 fill">
            
            </div>
        </div>
     </div>   
    `
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate22') {
    let width = dom.offsetWidth
    if (dom.offsetHeight < width) {
      width = dom.offsetHeight
    }
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let color = '#30daff'
    if (animateOption.animateSubName && animateOption.animateSubName.color) {
      color = animateOption.animateSubName.color
    }

    yun.innerHTML = `<div style=" margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: 100%; height: 100%; overflow: hidden;position:relative;">
    <div class="${css}" style="animation:torunquan 10s linear infinite; position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width}px; height: ${width}px; ">
        <svg width="100%" height="100%" viewBox="-50,-50,250,250" version="1.1" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(-35deg);">        <defs>          <filter id="glow" x="-5000%" y="-5000%" width="10000%" height="10000%">            <feFlood result="flood" flood-color="${color}" flood-opacity="0.45"></feFlood>            <feComposite in="flood" result="mask" in2="SourceGraphic" operator="in"></feComposite>            <feMorphology in="mask" result="dilated" operator="dilate" radius="8"></feMorphology>            <feGaussianBlur in="dilated" result="blurred" stdDeviation="8"></feGaussianBlur>            <feMerge>              <feMergeNode in="blurred"></feMergeNode>              <feMergeNode in="SourceGraphic"></feMergeNode>            </feMerge>          </filter>        </defs>        <path d=" M175 75 A100,100 0 0,1 157.51134982782952,131.4967003424938 M155.4893797355914 134.34188866037016 A100,100 0 0,1 107.88666467385832,169.4376370237481 M104.57080500440466 170.52783621223438 A100,100 0 0,1 45.42919499559537,170.52783621223438 M42.11333532614171 169.4376370237481 A100,100 0 0,1 -5.489379735591399,134.34188866037016 M-7.511349827829505 131.4967003424938 A100,100 0 0,1 -25,75.00000000000001" stroke="${color}" stroke-width="4" filter="url(#glow)" fill="none"></path>      </svg>
    </div>
    <div class="center" style="position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width / 2}px; height: ${width / 2}px; border-radius: ${width / 2}px; background-image: radial-gradient(${color}00 45%, ${color}22 59%, ${color}ff 72%);"></div>
</div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate23') {
    let width = dom.offsetWidth
    if (dom.offsetHeight < width) {
      width = dom.offsetHeight
    }
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let color = '#30daff'
    if (animateOption.animateSubName && animateOption.animateSubName.color) {
      color = animateOption.animateSubName.color
    }

    yun.innerHTML = `<div style=" margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: 100%; height: 100%; overflow: hidden;position:relative;">
    <div class="${css}" style="animation:torunquan 10s linear infinite; position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width}px; height: ${width}px; ">
    <svg width="100%" height="100%" viewBox="-50,-50,250,250" version="1.1" xmlns="http://www.w3.org/2000/svg">        <defs>          <filter id="pluginPreviewglow" x="-5000%" y="-5000%" width="10000%" height="10000%">            <feFlood result="flood" flood-color="${color}" flood-opacity="0.75"></feFlood>            <feComposite in="flood" result="mask" in2="SourceGraphic" operator="in"></feComposite>            <feMorphology in="mask" result="dilated" operator="dilate" radius="8"></feMorphology>            <feGaussianBlur in="dilated" result="blurred" stdDeviation="8"></feGaussianBlur>            <feMerge>              <feMergeNode in="blurred"></feMergeNode>              <feMergeNode in="SourceGraphic"></feMergeNode>            </feMerge>          </filter>          <filter id="pluginPreviewglowLight" x="-5000%" y="-5000%" width="10000%" height="10000%">            <feFlood result="flood" flood-color="${color}" flood-opacity="0.45"></feFlood>            <feComposite in="flood" result="mask" in2="SourceGraphic" operator="in"></feComposite>            <feMorphology in="mask" result="dilated" operator="dilate" radius="8"></feMorphology>            <feGaussianBlur in="dilated" result="blurred" stdDeviation="8"></feGaussianBlur>            <feMerge>              <feMergeNode in="blurred"></feMergeNode>              <feMergeNode in="SourceGraphic"></feMergeNode>            </feMerge>          </filter>        </defs>        
    <path d=" M175 75 A100,100 0 0,1 157.90375725550416,130.9192903470747 M155.90169943749476 133.77852522924732 A100,100 0 0,1 109.20201433256688,168.96926207859082 M105.90169943749476 170.10565162951536 A100,100 0 0,1 47.4362644183001,171.1261695938319 M44.09830056250527 170.10565162951536 A100,100 0 0,1 -3.8010753606721863,136.56614753256585 M-5.901699437494727 133.77852522924732 A100,100 0 0,1 -24.93908270190957,78.48994967025007 M-25 75.00000000000001 A100,100 0 0,1 -7.903757255504189,19.08070965292533 M-5.901699437494742 16.2214747707527 A100,100 0 0,1 40.79798566743307,-18.969262078590816 M44.098300562505244 -20.10565162951535 A100,100 0 0,1 102.56373558169994,-21.126169593831875 M105.90169943749473 -20.105651629515364 A100,100 0 0,1 153.80107536067214,13.433852467434114 M155.90169943749473 16.221474770752664 A100,100 0 0,1 174.93908270190957,71.51005032974992" stroke="rgba(48,218,255,0.2)" stroke-width="4" filter="url(#pluginPreviewglow)" fill="none"></path>        
    <path id="rotateLight_32013573500812953" d=" M175 75 A100,100 0 0,1 157.90375725550416,130.9192903470747 M155.90169943749476 133.77852522924732 A100,100 0 0,1 109.20201433256688,168.96926207859082 M105.90169943749476 170.10565162951536 A100,100 0 0,1 47.4362644183001,171.1261695938319 M44.09830056250527 170.10565162951536 A100,100 0 0,1 -3.8010753606721863,136.56614753256585 M-5.901699437494727 133.77852522924732 A100,100 0 0,1 -24.93908270190957,78.48994967025007 M-25 75.00000000000001 A100,100 0 0,1 -7.903757255504189,19.08070965292533 M-5.901699437494742 16.2214747707527 A100,100 0 0,1 40.79798566743307,-18.969262078590816 M44.098300562505244 -20.10565162951535 A100,100 0 0,1 102.56373558169994,-21.126169593831875 M105.90169943749473 -20.105651629515364 A100,100 0 0,1 153.80107536067214,13.433852467434114 M155.90169943749473 16.221474770752664 A100,100 0 0,1 174.93908270190957,71.51005032974992" stroke="${color}" stroke-width="4" filter="url(#pluginPreviewglowLight)" fill="none"></path>      
    </svg>
    </div>
    <div class="center" style="position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width / 2}px; height: ${width / 2}px; border-radius: ${width / 2}px; background-image: radial-gradient(${color}00 45%, ${color}22 59%, ${color}ff 72%);"></div>
</div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate24') {
    let width = dom.offsetWidth
    if (dom.offsetHeight < width) {
      width = dom.offsetHeight
    }
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')
    let css = ''
    if (!animateOption.isLoop) {
      css = 'animatecount1'
    }
    let color = '#30daff'
    if (animateOption.animateSubName && animateOption.animateSubName.color) {
      color = animateOption.animateSubName.color
    }

    yun.innerHTML = `<div style=" position: relative; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width}px; height: ${width}px; overflow: hidden;">
    <div class="center" style="position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width / 2}px; height: ${width / 2}px; border-radius: 50%; background-image: radial-gradient(${color}00 45%, ${color}22 59%, ${color} 72%); animation: 10000ms linear 0s infinite normal none running galaxy-rotate;">
        <div class="point" style="width: 7.65957px; height: 7.65957px; border-radius: ${width / 2}px;background-color: #fff; box-shadow: ${color} 0px -0.478723px 5.74468px 2.87234px; position: absolute; left: 119.681px; top: -2.87234px;"></div>
    </div>
    <div class="curve-wrap ${css}" style="position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width / 1.3}px; height: ${width / 1.3}px; animation: 10000ms linear 0s infinite normal none running galaxy-rotate-reverse;">
        <svg style="transform: rotate(45deg)" width="100%" height="100%" viewBox="-5,-5,210,210" version="1.1" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="pluginPreviewlinearColor" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${color}00"></stop>
                    <stop offset="20%" stop-color="${color}00"></stop>
                    <stop offset="100%" stop-color="${color}"></stop>
                </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="100" stroke="url(#pluginPreviewlinearColor)" stroke-width="2" fill="none"></circle>
        </svg>
        <div class="point" style="width: 7.65957px; height: 7.65957px; border-radius: ${width / 2}px; background-color: rgb(255, 255, 255); box-shadow: ${color} 0px -0.478723px 5.74468px 2.87234px; position: absolute; left: ${width / 2.607}px; top: ${width / 1.334}px;"></div>
    </div>
    <div class="curve-wrap ${css}" style="position: absolute; margin: auto; top: 0px; right: 0px; bottom: 0px; left: 0px; width: ${width / 1.03}px; height: ${width / 1.03}px; animation: 10000ms linear 0s infinite normal none running galaxy-rotate;">
        <svg style="transform: rotate(45deg)" width="100%" height="100%" viewBox="-5,-5,210,210" version="1.1" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="pluginPreviewlinearColor2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${color}00"></stop>
                    <stop offset="20%" stop-color="${color}00"></stop>
                    <stop offset="100%" stop-color="${color}"></stop>
                </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="100" stroke="url(#pluginPreviewlinearColor2)" stroke-width="2" fill="none"></circle>
        </svg>
        <div class="point" style="width: 7.65957px; height: 7.65957px; border-radius: ${width / 2}px; background-color: rgb(255, 255, 255); box-shadow: ${color} 0px -0.478723px 5.74468px 2.87234px; position: absolute; left: ${width / 2.039}px; top: ${width / 1.039}px;"></div>
    </div>
</div>`
    dom.appendChild(yun)
  } else if (animateOption.animateName === 'animate25') {
    let width = dom.offsetWidth
    if (dom.offsetHeight < width) {
      width = dom.offsetHeight
    }
    let yun = document.createElement('div')
    yun.setAttribute('class', 'yun-container')

    let colors = ['#3498db', '#1abc9c', '#e74c3c', '#9b59b6']
    if (animateOption.animateSubName && animateOption.animateSubName.colors && animateOption.animateSubName.colors.length > 0) {
      colors = animateOption.animateSubName.colors
    }

    yun.innerHTML = '<canvas width="100%" height="100%" style="width:100%;height:100%;background:transparent;"></canvas>'
    dom.appendChild(yun)
    new Particles(dom.querySelector('canvas'), colors).run()
  }
}
export function animationFun (chartLayout) {
  setTimeout(() => {
    chartLayout.forEach((item, index) => {
      let animateOption = item.content.animateOption || {}
      let c = `.animateclass${index} .chart_content`

      let dom = document.querySelector(c)
      if (!dom) {
        return
      }
      animeRun(dom, animateOption)
    })
  }, 100)
}

export function animationFunWidget (runchart) {
  setTimeout(() => {
    let dataJson = runchart.dataJson || {}
    let dataParam = runchart.dataParam || {}

    if (dataJson.animateOption) {
      let animateOption = JSON.parse(JSON.stringify(dataJson.animateOption || {}))
      let functionJs = animateOption.functionJs || ''
      if (functionJs) {
        if (functionJs.indexOf('return ') === -1) {
          functionJs = 'return ' + functionJs
        }
        try {
          // eslint-disable-next-line no-new-func
          let func = new Function('self', 'dataParam', functionJs)
          let animateSubName = func(runchart, dataParam)
          if (animateSubName) {
            animateOption.animateSubName = animateSubName
          }
        } catch (e) {
          // console.log(e)
        }
      }

      let dom = runchart.$el.querySelector('.chart_content')
      if (!dom) {
        return
      }
      animeRun(dom, animateOption)
    }
  }, 100)
}

export function animationFunWidgetClose (runchart) {
  setTimeout(() => {
    let dataJson = runchart.dataJson || {}
    if (dataJson.animateOption) {
      let animateOption = {
        animateName: ''
      }
      let dom = runchart.$el.querySelector('.chart_content')
      if (!dom) {
        return
      }
      animeRun(dom, animateOption)
    }
  }, 100)
}
