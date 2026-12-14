import AppRoutes from './app.routes.jsx'
import "./design-system/index.scss";
import "./design-system/document.scss";
import { AuthProvider } from './features/auth/auth.context.jsx';
import { PostContextProvider } from './features/post/post.context.jsx';

const App = () => {
  return (
    <AuthProvider>
      <PostContextProvider>
        <div data-ds data-theme="dark" className="ds-app">
          <AppRoutes/>
        </div>
      </PostContextProvider>
    </AuthProvider>
  )
}

export default App
