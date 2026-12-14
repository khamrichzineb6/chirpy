import { Feed } from "./components/Feed";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { Sidebar } from "./components/Sidebar";
import { posts } from "./data/seed";

function App() {
  return (
    <Layout header={<Header />} sidebar={<Sidebar />}>
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;
