const projects = [
  {
    title: "个人主页与作品集",
    type: "web",
    label: "Web",
    description: "一个适合 GitHub Pages 托管的静态首页，用来集中展示项目、文章和学习笔记。",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    link: "https://github.com/baijinchao1/baijinchao1"
  },
  {
    title: "自动化效率工具",
    type: "tool",
    label: "Tool",
    description: "整理常用脚本、工作流和小工具，把重复劳动变成可复用的命令。",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    link: "https://github.com/baijinchao1"
  },
  {
    title: "学习实验室",
    type: "learning",
    label: "Learning",
    description: "记录技术学习、代码练习和阶段性实验，让知识积累有清晰轨迹。",
    image: "https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?auto=format&fit=crop&w=1200&q=80",
    link: "https://github.com/baijinchao1"
  }
];

const articles = [
  {
    date: "2026.06",
    title: "如何维护一个长期可用的个人主页",
    summary: "从信息架构、项目卡片、文章索引到部署方式，记录一次轻量静态站点的搭建思路。",
    link: "#"
  },
  {
    date: "2026.06",
    title: "把 GitHub Pages 当成作品的起点",
    summary: "个人展示页不只是简历，也可以是项目文档、学习轨迹和持续创作的入口。",
    link: "#"
  },
  {
    date: "2026.06",
    title: "静态页面的内容更新策略",
    summary: "用小数据数组管理项目与文章，既保持页面轻量，也让后续维护更直观。",
    link: "#"
  }
];

const projectGrid = document.querySelector("#project-grid");
const articleList = document.querySelector("#article-list");
const filters = document.querySelectorAll(".filter");
const header = document.querySelector(".site-header");

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.type === filter);

  projectGrid.innerHTML = visibleProjects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-image" style="background-image: url('${project.image}')"></div>
          <div class="project-body">
            <span class="project-type">${project.label}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a class="project-link" href="${project.link}" rel="noreferrer">打开项目</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderArticles() {
  articleList.innerHTML = articles
    .map(
      (article) => `
        <article class="article">
          <time class="article-date">${article.date}</time>
          <div>
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
            <a href="${article.link}">阅读全文</a>
          </div>
        </article>
      `
    )
    .join("");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProjects(button.dataset.filter);
  });
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#project-count").textContent = projects.length;
document.querySelector("#article-count").textContent = articles.length;

renderProjects();
renderArticles();
updateHeader();

window.addEventListener("scroll", updateHeader, { passive: true });
