// ==UserScript==
// @name         B站推荐流首页
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  B站首页增强工具：支持播放量筛选、广告屏蔽、直播屏蔽、首页推荐流样式布局重排。
// @author       saul
// @match        *://www.bilibili.com/
// @match        *://www.bilibili.com/?*
// @match        *://www.bilibili.com/index.html
// @exclude      *://www.bilibili.com/video/*
// @exclude      *://www.bilibili.com/v/*
// @grant        none
// @run-at       document-end
// @license MIT
// @downloadURL https://update.greasyfork.org/scripts/582925/B%E7%AB%99%E6%8E%A8%E8%8D%90%E6%B5%81%E9%A6%96%E9%A1%B5.user.js
// @updateURL https://update.greasyfork.org/scripts/582925/B%E7%AB%99%E6%8E%A8%E8%8D%90%E6%B5%81%E9%A6%96%E9%A1%B5.meta.js
// ==/UserScript==

// 给左下角添加筛选按钮组
;(function () {
  const panel = document.createElement("div")
  panel.className = "filter-btn-panel"

  const style = document.createElement("style")
  style.innerHTML = `
.bili-feed-card.low-play-hidden,
.feed-card.low-play-hidden {
  display: none !important;
  flex: 0 0 0 !important;
  min-width: 0 !important;
  width: 0 !important;
  height: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  border: none !important;
}
.filter-btn-panel {
  position: fixed;
  left: 0px;
  bottom: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 5px;
}
.btn-style {
  padding: 7px 10px;
  background: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.btn-style.active {
  background: #00a1d6;
  border: none;
  color: #fff;
}
`

  const filteNumer = (num, button) => {
    // 给点下的按钮添加响应颜色
    document.querySelectorAll(".btn-style").forEach((b) => {
      b.classList.remove("active")
    })
    button.classList.add("active")

    const allCards = document.querySelectorAll(".bili-feed-card, .feed-card")

    allCards.forEach((card) => {
      // 先给所有card移除隐藏class
      card.classList.remove("low-play-hidden")

      const stats = card.querySelector(
        ".bili-video-card__stats--item span, .bili-video-card__stats--left span"
      )

      const text = stats ? stats.innerText : ""
      let count = 0
      const match = text.match(/([\d.]+)万/) // 取出万前的数字部分
      if (match) {
        count = parseFloat(match[1]) * 10000
      } else {
        count = parseInt(text.replace(/\D/g, "")) || 0
      }

      if (count < num) {
        card.classList.add("low-play-hidden")
      }
    })
  }

  const btn4 = document.createElement("button")
  btn4.textContent = "全部"
  btn4.className = "btn-style active"
  btn4.addEventListener("click", () => filteNumer(1, btn4))
  panel.appendChild(btn4)

  const btn = document.createElement("button")
  btn.textContent = ">1w"
  btn.className = "btn-style"
  panel.appendChild(btn)
  btn.addEventListener("click", () => filteNumer(10000, btn))

  const btn2 = document.createElement("button")
  btn2.textContent = ">10w"
  btn2.className = "btn-style"
  btn2.addEventListener("click", () => filteNumer(100000, btn2))
  panel.appendChild(btn2)

  const btn3 = document.createElement("button")
  btn3.textContent = ">100w"
  btn3.className = "btn-style"
  btn3.addEventListener("click", () => filteNumer(1000000, btn3))
  panel.appendChild(btn3)

  document.body.appendChild(panel)
  document.head.appendChild(style)
})()
;(function () {
  // 在此配置 UP 主黑名单
  // const blacklist = ['张召忠','金灿荣教授','观察者网','张维为','大漠叔叔','罗胖罗振宇','温铁军','观视频工作室','沈逸老师','卢克文工作室','九边视频','房兵','杜文龙','陈平眉山论剑','波士顿圆脸','赛雷系列','孤烟暮蝉','牛弹琴','翟东升','王骁Albert','思维实验室','地球知识局','乌鸦校尉CaptainWuya','历史调研室','张捷财经观察','宋晓军','食贫道','差评系列','潮妈','独夫之心','大头鹰','峰哥亡命天涯（乔戈里峰）','平原公子','渤海小吏','林霖心医','远方青木','傅正_','董佳宁','席亚洲','飞羽社','TomCat团座','冲浪普拉斯','胡律师看法','王世怡','双尾彗星','沈雁冰','所长林超','火星方阵','罗富强观察室','棱镜talk','章律YOYO','磊哥聊政经','斯奎奇大王','老王聊天','寶島台灣-雲林青年','学院派Academia','小牧phenix','李翔看世界','冯无畏','灯塔破壁人李晨','校尉说','志新观天下','吃瓜盟主','山河君Ace','西凉贾文和','熹天取经','瓜熟迪落拉','牧云隨風','-战舰波将金-','红色幻想乡B号机形态','半耳聆','尖峰苏打','官仁羽生','风平凪','燕三嘤嘤嘤','麻薯波比呀','未明子','阳和平','乡建茶舍','台灣館長','历史哥李易修','嘎嘎爱说话系列','不严肃问题研究室','寒国人台湾官方','章北海official','马督工','睡前消息','李雪花故事大王','汉男王工','张司令sammy','耿同学讲故事','煮夫亮哥系列','孟德斯韭','绝情修理工','三礼知天下'];
  const blacklist = []

  const style = document.createElement("style")
  style.innerHTML = blacklist
    .map((name) => {
      const encoded = encodeURIComponent(name)
      // 匹配首页、搜索页、侧边栏推荐
      return `:is(.bili-video-card, .video-page-card-small, .search-page-item, .v-card, .rank-item):has(a[href*="${encoded}"]) { display: none !important; }`
    })
    .join("\n")

  document.documentElement.appendChild(style)
})()
;(function () {
  "use strict"
  const style = document.createElement("style")
  style.innerHTML = `
/* 去掉adblock提示 */
.adblock-tips {
  display: none !important;
}
/* 去掉多余的选项 */
.bili-header__bar.slide-down .left-entry .v-popover-wrap ~ .v-popover-wrap {
  display: none !important;
}
/* 顶部操作栏高度缩小 */
.bili-header .bili-header__bar{
  height: 35px !important;
}
/* 顶部搜索框高度缩小 */
.bili-header .center-search-container .center-search__bar #nav-searchform{
  height: 35px !important;
}
/* logo缩小 */
.bili-header .left-entry__title .mini-header__logo{
  width: 45px !important;
}
/* 头像logo缩小 */
.bili-header .header-avatar-wrap .header-avatar-wrap--container .header-entry-mini{
  width: 29px !important;
  height: 29px !important;
  top: 9px !important;
}  
/* 去掉上传按钮 */
.right-entry-item--upload {
  display: none !important;
}
/* 去掉文字 */
.right-entry-text {
  display: none !important;
}
/* 去掉顶部菜单栏 */
.header-channel .header-channel-fixed {
  display: none !important;
}
/* body的最小宽度800px */
.smallest-width{
  min-width: 800px !important;
}
/* 视频容器宽度100% */
.bili-feed4-layout {
  max-width: 100% !important;
  padding: 0 !important;
}
/* 视频容器用flex布局 */
.container.is-track,
.feed-roll-wrap,
.bili-layout,
main.bili-layout,
.recommended-container_floor-aside .container {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: center !important;
  gap: 10px !important;
  grid-template-columns: none !important;
  max-width: 100% !important;
}
/* 视频div宽度18%，不影响低播放视频div的display属性 */
.bili-feed-card:not(.low-play-hidden),
.feed-card:not(.low-play-hidden),
.bili-video-card:not(.low-play-hidden) {
  flex: 0 0 calc(18%) !important;
  min-width: 250px !important;
  margin: 0 !important;
  display: block !important;
}
/* 隐藏直播卡片 */
.bili-live-card {
  display: none !important;
}
.bili-feed-card:has(.bili-live-card) {
  display: none !important;
}
/* 隐藏没有不感兴趣按钮的div */
.bili-feed-card:has(.bili-video-card.is-rcmd:not(.enable-no-interest)) {
  display: none !important;
}
.feed-card:has(.bili-video-card.is-rcmd:not(.enable-no-interest)) {
  display: none !important;
}
/* 隐藏没有不感兴趣按钮的div */
.bili-video-card:not(.enable-no-interest) {
  display: none !important;
}
/* 隐藏大卡片 */
.floor-single-card {
  display: none !important;
}
/* 隐藏推广视频 */
.ad-report,
.recommended-swipe,
.gg-floor-module,
.bili-video-card__ad-icon {
  display: none !important;
}
`
  document.head.appendChild(style)
})()
