import { defineConfig } from 'vitepress'
// https://vitepress.dev/reference/site-config

// 1. 获取环境变量并判断
// 如果环境变量 EDGEONE 等于 '1'，说明在 EdgeOne 环境，使用根路径 '/'
// 否则默认是 GitHub Pages 环境，使用仓库子路径 '/easy-vecdb/'
const isEdgeOne = process.env.EDGEONE === '1'
const baseConfig = isEdgeOne ? '/' : '/pumpkin-book/'

export default defineConfig({
  lang: 'zh-CN',
  title: "南瓜书（pumpkin-book）",
  description: "《机器学习》（西瓜书）公式详解",
  base: baseConfig,
  // 迁到 VitePress 以前是 docsify，地址是 #/ 开头的（纸质书、别的网站里留着 #/errata、#/chapter1/chapter1 这种链接）：
  // 打开时换成对应的页面再跳过去。docsify 小节的 ?id= 和 VitePress 的锚点对不上，只跳到那一页；路径开头的斜杠去掉，
  // 只在本站里跳（base 是 / 时 #//example.com 不会拼成 //example.com 跳到别的网站）
  head: [
    [
      'script',
      {},
      `(function () {
  var hash = location.hash;
  if (hash.indexOf('#/') !== 0) return;
  var path = hash.slice(2).split('?')[0];
  try { path = decodeURIComponent(path); } catch (e) {}
  path = path.replace(/^[\\/\\\\]+/, '').replace(/\\.md$/, '').replace(/^README$/i, '');
  // 带 .. 的回首页：不跳出 base（同一个源里的别的项目）
  if (/(^|\\/)\\.\\.(\\/|$)/.test(path)) path = '';
  // 页面地址带 .html（没开 cleanUrls，和站里的链接一样，不靠服务器补扩展名）
  var page = path === '' || /\\/$/.test(path) ? path : path + '.html';
  location.replace('${baseConfig}' + encodeURI(page));
})();`,
    ],
  ],
  markdown: {
    // 公式用 VitePress 自带的 math：它内部 import package.json 里的 markdown-it-mathjax3（所以这个依赖要留着），
    // 下面的选项原样传给它。别改回在 config(md) 里自己 md.use(mathjax3)：VitePress 会给 <mjx-container> 加 v-pre，
    // 自己接没有这一步，Vue 把 mjx-container 当成组件、把公式的 SVG 逐个节点编进页面脚本，构建要 7GB 多的堆内存，
    // 预渲染的页面里也没有公式（要等脚本加载完才显示）
    math: {
      tex: {
        macros: {
          textcircled: ['\\enclose{circle}{#1}', 1]
        }
      }
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/pumpkin-logo.png',
    nav: [
      { text: '纸质版勘误表', link: '/errata' },
      { text: 'PDF版本下载', link: 'https://github.com/datawhalechina/pumpkin-book/releases' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换'
            }
          }
        }
      }
    },
    sidebar: [
      {
        items: [
          { text: '第1章 绪论', link: '/chapter1/chapter1' },
          { text: '第2章 模型评估', link: 'chapter2/chapter2' },
          { text: '第3章 线性模型', link: 'chapter3/chapter3' },
          { text: '第4章 决策树', link: 'chapter4/chapter4' },
          { text: '第5章 神经网络', link: 'chapter5/chapter5' },
          { text: '第6章 支持向量机', link: 'chapter6/chapter6' },
          { text: '第7章 贝叶斯分类器', link: 'chapter7/chapter7' },
          { text: '第8章 集成学习', link: 'chapter8/chapter8' },
          { text: '第9章 聚类', link: 'chapter9/chapter9' },
          { text: '第10章 降维与度量学习', link: 'chapter10/chapter10' },
          { text: '第11章 特征选择与稀疏学习', link: 'chapter11/chapter11' },
          { text: '第12章 计算学习理论', link: 'chapter12/chapter12' },
          { text: '第13章 半监督学习', link: 'chapter13/chapter13' },
          { text: '第14章 概率图模型', link: 'chapter14/chapter14' },
          { text: '第15章 规则学习', link: 'chapter15/chapter15' },
          { text: '第16章 强化学习', link: 'chapter16/chapter16' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/datawhalechina/pumpkin-book' }
    ],

    editLink: {
      pattern: 'https://github.com/datawhalechina/pumpkin-book/edit/master/docs/:path'
    },

    footer: {
      message: '<a href="https://beian.miit.gov.cn/" target="_blank">京ICP备2026002630号-1</a>',
      copyright: '本作品采用 <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">知识共享署名-非商业性使用-相同方式共享 4.0 国际许可协议（CC BY-NC-SA 4.0）</a> 进行许可'
    }
  }
})
