import {
  Search,
  Bell,
  Home,
  MessageCircle,
  Users,
  BookOpen,
  Wrench,
  Settings,
  UserRound,
  Heart,
  Share2,
  Paperclip,
  Send,
  MoreHorizontal,
  Code2,
} from "lucide-react";
import "./App.css";

const posts = [
  {
    name: "IvanIvanov2458ah",
    time: "15 минут назад",
    status: "Новичок",
    text: "Hello world!",
    likes: 5,
    comments: 2,
  },
  {
    name: "Владимир Никитин",
    time: "1 час назад",
    status: "Специалист",
    text: "Хочу поделиться с вами одной важной программой, которую я написал за несколько дней. Результат и исходники я сбрасываю сюда...",
    likes: 25,
    comments: 10,
  },
];

const navigation = [
  { label: "Главная", icon: Home },
  { label: "Сообщения", icon: MessageCircle },
  { label: "Сообщества", icon: Users },
  { label: "Авторы и блоги", icon: BookOpen },
  { label: "Мастерская", icon: Wrench },
];

function Logo() {
  return (
    <div className="logo">
      <div className="logo-rings">
        <span />
        <span />
      </div>

      <span className="logo-name">КРУГ</span>

      <img
        src="src/assets/krug_mini.png"
        alt="КРУГ"
        className="mobile-logo"
      />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Logo />

        <div className="search-box">
          <Search size={21} />
          <input placeholder="Поиск по КРУГУ..." />
        </div>

        <div className="header-actions">
          <button
            className="icon-button mobile-search"
            aria-label="Поиск"
          >
            <Search />
          </button>

          <button className="icon-button" aria-label="Уведомления">
            <Bell />
          </button>

          <button className="avatar header-avatar" aria-label="Профиль" />
        </div>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <a
            href="#"
            className={`nav-link ${label === "Главная" ? "active" : ""}`}
            key={label}
          >
            <Icon size={20} />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-divider" />

      <a href="#" className="nav-link">
        <UserRound size={20} />
        <span>Мой профиль</span>
      </a>

      <a href="#" className="nav-link">
        <Settings size={20} />
        <span>Настройки</span>
      </a>
    </aside>
  );
}

function CreatePost() {
  return (
    <section className="create-post">
      <input placeholder="Создать пост..." />
      <div className="create-post-actions">
        <button className="attach-button" aria-label="Прикрепить файл">
          <Paperclip size={25} />
        </button>
        <button className="publish-button">
          <span>Опубликовать</span>
          <Send size={18} />
        </button>
      </div>
    </section>
  );
}

function PostCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="post-card">
      <div className="post-header">
        <div className="avatar" />
        <div className="post-author">
          <strong>{post.name}</strong>
          <span>
            {post.time} · {post.status}
          </span>
        </div>
        <button className="more-button" aria-label="Дополнительно">
          <MoreHorizontal />
        </button>
      </div>

      <p className="post-text">{post.text}</p>

      <div className="post-actions">
        <button className="post-action">
          <Heart size={22} fill="currentColor" />
          <strong>{post.likes}</strong>
        </button>
        <button className="post-action">
          <MessageCircle size={22} />
          <strong>{post.comments}</strong>
        </button>
        <button className="post-action share-action">
          <Share2 size={22} />
          <span>Поделиться</span>
        </button>
      </div>
    </article>
  );
}

function Feed() {
  return (
    <main className="feed">
      <CreatePost />
      {posts.map((post) => (
        <PostCard post={post} key={post.name} />
      ))}
    </main>
  );
}

function RightSidebar() {
  return (
    <aside className="right-sidebar">
      <section className="right-card">
        <h3>Кого можно добавить</h3>
        <div className="suggestion">
          <div className="avatar small-avatar" />
          <div>
            <strong>Дмитрий Петров</strong>
            <span>Frontend-разработчик</span>
          </div>
        </div>
        <div className="suggestion">
          <div className="avatar small-avatar" />
          <div>
            <strong>Мария Смирнова</strong>
            <span>Python-разработчик</span>
          </div>
        </div>
      </section>

      <section className="right-card">
        <h3>Популярные сообщества</h3>
        <div className="community">
          <Code2 />
          <div>
            <strong>Frontend-разработка</strong>
            <span>IT-сообщество</span>
          </div>
        </div>
        <div className="community">
          <Code2 />
          <div>
            <strong>Python Community</strong>
            <span>Программирование</span>
          </div>
        </div>
      </section>
    </aside>
  );
}

function MobileNavigation() {
  return (
    <nav className="mobile-navigation">
      <a href="#" className="mobile-nav-link active">
        <Home />
        <span>Главная</span>
      </a>
      <a href="#" className="mobile-nav-link">
        <Users />
        <span>Сообщества</span>
      </a>
      <a href="#" className="mobile-nav-link create-mobile">
        <span className="plus-circle">+</span>
        <span>Создать</span>
      </a>
      <a href="#" className="mobile-nav-link">
        <MessageCircle />
        <span>Сообщения</span>
      </a>
      <a href="#" className="mobile-nav-link">
        <UserRound />
        <span>Профиль</span>
      </a>
    </nav>
  );
}

function App() {
  return (
    <>
      <Header />
      <div className="page-layout">
        <Sidebar />
        <Feed />
        <RightSidebar />
      </div>
      <MobileNavigation />
    </>
  );
}

export default App;
