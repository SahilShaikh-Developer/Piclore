import AppRoutes from './app.routes.jsx'
import "./design-system/index.scss";
import "./design-system/document.scss";
import { ThemeProvider } from "./design-system";
import { AuthProvider } from './features/auth/auth.context.jsx';
import { PostContextProvider } from './features/post/post.context.jsx';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PostContextProvider>
          <div data-ds className="ds-app">
            <AppRoutes/>
          </div>
        </PostContextProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
