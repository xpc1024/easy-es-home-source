module.exports = function advHtml() {

  /**
   * 广告列表
   */
  let sidebarArray = [
    `<a name="adv" class="none" href="https://www.tongzhouyun.com/" target="_blank">
      <img className="no-zoom" height="60" width="224" src="/img/sponsor/agile.png">
    </a>`,
    `<a name="adv" class="none" href="https://easysearch.cn" target="_blank">
      <img className="no-zoom" height="60" width="224" src="/img/sponsor/easysearch-banner.png">
    </a>`,
    `<a name="adv" class="none" href="https://www.lcayun.com/?utm_source=easy_es&utm_medium=referral&utm_content=docs_cn" target="_blank">
      <img className="no-zoom" height="60" width="224" src="/img/sponsor/lcy.jpg">
    </a>`,
    `<a name="adv" class="none" href="https://ai.haozcloud.com" target="_blank">
       <img className="no-zoom" height="60" width="224" src="/img/sponsor/hz-ai-banner.jpg">
    </a>`,
    `<a name="adv" class="none" href="https://fastbee.cn/" target="_blank">
      <img className="no-zoom" height="60" width="224" " src="/img/sponsor/fxwl.png">
    </a>`
  ]

  let _html = `<div style="width:224px;margin:0 auto;display:flex;flex-direction: column;"> 
                ${sidebarArray.join("")}
                <div style="order: 9999;">
                  <br/> 
                  <span style='color: gray;font-size: smaller;'>广告采用随机轮播方式显示</span>
                  <span style='color: #E01E5A;font-size: smaller;font-weight: bolder;float: right'>❤️<a href='/pages/fb599d/'>成为赞助商</a></span>
                  <br/>
                </div>
                <div style="order: 100000;background-color:var(--borderColor);width:100%;height:1px;margin: 30px 0px 0px 0px;position:relative;">
                  <button style='border-radius: 100%;padding: 0;text-align: center;border: none;background-color: #ff3861;cursor: pointer;position: absolute;left: calc(50% - 15px);top: -15px;height: 30px;width: 30px;color: #fff;' onclick='document.getElementById("sidebar-slot-top").style.display="none"'>收</button>
                </div>
              </div>
              `

  return _html;
}