import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Avatar, Button } from "../../../design-system";

const UserResultItem = ({ user, currentUsername, onToggleFollow }) => {
  const [following, setFollowing] = useState(false);
  const [followError, setFollowError] = useState("");
  const followingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const canFollow = Boolean(
    user &&
    onToggleFollow &&
    currentUsername &&
    user.username !== currentUsername,
  );

  const handleFollowClick = async () => {
    if (!canFollow || following || followingRef.current) {
      return;
    }

    followingRef.current = true;
    setFollowing(true);
    setFollowError("");

    try {
      const result = await onToggleFollow(user.username, !user.isFollowing);
      if (
        mountedRef.current &&
        result &&
        !result.success &&
        !result.ignored &&
        result.message
      ) {
        setFollowError(result.message);
      }
    } finally {
      followingRef.current = false;
      if (mountedRef.current) {
        setFollowing(false);
      }
    }
  };

  return (
    <li className="ds-search-result-item">
      <div className="ds-search-result-row">
        <Link
          className="ds-search-user-link"
          to={`/profile/${encodeURIComponent(user.username)}`}
        >
          <Avatar
            size="sm"
            src={user.profileImage}
            alt={`${user.username}'s avatar`}
            name={user.username}
          />
          <span className="ds-search-username">{user.username}</span>
        </Link>
        {canFollow && (
          <Button
            type="button"
            variant={user.isFollowing ? "secondary" : "primary"}
            size="sm"
            className="ds-search-follow-btn"
            disabled={following}
            loading={following}
            onClick={handleFollowClick}
          >
            {user.isFollowing ? "Unfollow" : "Follow"}
          </Button>
        )}
      </div>
      {followError && (
        <p className="ds-search-follow-error" aria-live="polite">
          {followError}
        </p>
      )}
    </li>
  );
};

export default UserResultItem;
