/**
 * 个人名片 · 唯一推荐修改的文件（像填表一样改下面对象即可）
 * 说明见仓库根目录 README.md
 */
const CONFIG = {
  meta: {
    title: 'XXXDSYX · 个人名片',
    description:
      'XXXDSYX — 个人名片：简介与兴趣。',
    lang: 'zh-CN'
  },

  /** 顶栏与页脚文案 */
  site: {
    headerName: 'XXXDSYX',
    footerName: 'XXXDSYX',
    footerOrg: 'Github',
    footerNote: '本页为 github.io 静态部署教程示例 · 左右滑动或方向键切换'
  },

  /**
   * 底部圆点导航顺序与每一「张」幻灯片
   * 不需要某一整页时，把对应项的 enabled 改为 false（不必删 HTML）
   */
  slides: [
    { id: 'home', enabled: true, navLabel: '主页', navAriaLabel: '首页' },
    { id: 'skills', enabled: true, navLabel: '技能', navAriaLabel: '技能与兴趣' },
    { id: 'research', enabled: true, navLabel: '科研经历', navAriaLabel: '科研经历' },
    { id: 'competition', enabled: true, navLabel: '竞赛获奖', navAriaLabel: '竞赛获奖' },
    { id: 'internship', enabled: true, navLabel: '实习经验', navAriaLabel: '实习经验' },
    { id: 'social', enabled: true, navLabel: '社会实践', navAriaLabel: '社会实践' }
  ],

  /** 装饰图：右下角水印；技能等卡片标题旁小图标 */
  assets: {
    watermark: 'assets/FDU.png',
    sectionIcon: 'assets/标题.svg'
  },

  profile: {
    greetingLead: '你好，我是',
    /** 首页大标题里渐变显示的名字 */
    displayName: 'XXXDSYX',
    locationLine: 'xxx书院',
    intro: '小学生一枚；本页是 GitHub Pages 静态个人名片的示例，展示简介与经历片段。',
    quote: '「生命不息折腾不止！」',
    /** 头像：可把图片放到 assets/ 下，例如 assets/avatar.jpg */
    avatar: 'assets/秘书处_线条.png',
    avatarAlt: 'XXXDSYX',
    aboutTitle: 'About Me',
    /** 右侧「关于我」列表；有 href 时渲染为链接 */
    aboutRows: [
      { label: '年龄', value: '永远的 18 岁' },
      { label: '爱好', value: '探索世界' },
      {
        label: 'GitHub',
        value: 'xiaoxiaoxiaodeseyixia',
        href: 'https://github.com/xiaoxiaoxiaodeseyixia/xiaoxiaoxiaodeseyixia.github.io'
      },
      {
        label: '联系方式',
        value: '邮箱',
        href: '163.com'
      }
    ]
  },

  links: {
    /** 右上角「GitHub 仓库」按钮 */
    repoUrl: 'https://github.com/xiaoxiaoxiaodeseyixia',
    repoLabel: 'GitHub 仓库',
    /** 主按钮文案与跳转的幻灯片 id（须为上面 slides 中某一 id） */
    primaryCtaLabel: '浏览经历',
    primaryCtaSlideId: 'research'
  },

  skills: {
    title: '技能',
    columns: [
      {
        sections: [
          {
            heading: 'Language',
            items: ['Chinese', 'English']
          },
          {
            heading: 'Interests',
            items: ['Photography', 'Painting', 'Go-kart']
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Tech',
            items: [
              'Python',
              'C++',
              'Unity',
              'Godot',
              'Matlab',
              'SPSS',
              'SQL'
            ]
          }
        ]
      },
      {
        sections: [
          {
            heading: 'Reading list（寻找书友中……）',
            items: ['《人间词话》', '《人间草木》', '《百年孤独》']
          }
        ]
      }
    ]
  },

  /** 各经历页：标题 + 字符串列表（留空数组则整段列表不渲染） */
  timelines: {
    research: {
      title: '科研经历',
      items: [
        <a href="https://xiaoxiaoxiaodeseyixia.github.io/carrier-tariff-site/">跳转到其他项目</a>

        '   中国移动：https://xiaoxiaoxiaodeseyixia.github.io/carrier-tariff-site/ ',
           '中国联通：https://xiaoxiaoxiaodeseyixia.github.io/carrier-tariff-site/unicom/ ',
           '中国电信：https://xiaoxiaoxiaodeseyixia.github.io/carrier-tariff-site/telecom/ ',
           '中国广电：https://xiaoxiaoxiaodeseyixia.github.io/carrier-tariff-site/gb/',
        '参与',
        'xxxx 实验室奖'
      ]
    },
    competition: {
      title: '竞赛获奖经历',
      items: [
        '抬杠大赛冠军',
        '潜水大赛冠军'
      ]
    },
    internship: {
      title: '实习经验',
      items: [
        '家里厨房暑期优秀实习生',
        '深度参与撸猫遛狗项目，实习认证时长 100h+'
      ]
    },
    social: {
      title: '社会实践',
      items: ['2008 年感动中国人物得主', '被窝测评大师']
    }
  }
}
