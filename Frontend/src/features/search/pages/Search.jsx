import { useEffect, useRef } from "react";
import { Link } from "react-router";
import {
  Button,
  Search as SearchIcon,
  TextField,
} from "../../../design-system";
import { useAuth } from "../../auth/hooks/useAuth";
import UserResultItem from "../components/UserResultItem";
import { useUserSearch } from "../hooks/useUserSearch";
import "../style/search.scss";

const Search = () => {
  const { user } = useAuth();
  const currentUsername = user?.username;
  const { query, setQuery, status, users, error, retry, handleToggleFollow } =
    useUserSearch();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="ds-search-page">
      <section className="ds-search-container">
        <div className="ds-search-header">
          <h1 className="ds-search-title">Search users</h1>
          <Link
            className="ds-btn ds-btn--ghost ds-btn--sm ds-search-back-link"
            to="/"
          >
            Back to feed
          </Link>
        </div>

        <div className="ds-search-field-wrap" role="search">
          <span className="ds-search-field-icon" aria-hidden="true">
            <SearchIcon size={18} />
          </span>
          <TextField
            ref={inputRef}
            type="search"
            className="ds-search-field"
            label="Search username"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={50}
            placeholder="Search username"
          />
        </div>

        {status === "idle" && (
          <p className="ds-search-hint">Type a username to search</p>
        )}

        {status === "loading" && (
          <p className="ds-search-hint" aria-live="polite">
            Searching...
          </p>
        )}

        {status === "error" && (
          <div className="ds-surface ds-search-state">
            <p className="ds-search-error" aria-live="polite">
              {error}
            </p>
            <Button type="button" variant="secondary" onClick={retry}>
              Try again
            </Button>
          </div>
        )}

        {status === "success" && users.length === 0 && (
          <div className="ds-surface ds-search-state">
            <p className="ds-search-muted">No users found</p>
          </div>
        )}

        {status === "success" && users.length > 0 && (
          <div className="ds-surface ds-search-panel">
            <ul className="ds-search-results">
              {users.map((resultUser) => (
                <UserResultItem
                  key={resultUser.username}
                  user={resultUser}
                  currentUsername={currentUsername}
                  onToggleFollow={handleToggleFollow}
                />
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};

export default Search;
