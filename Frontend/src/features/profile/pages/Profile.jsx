import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { Avatar, Button } from "../../../design-system";
import { useAuth } from "../../auth/hooks/useAuth";
import { useProfile } from "../hooks/useProfile";
import "../style/profile.scss";

function FollowButton({ isFollowing, onToggleFollow }) {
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

  const handleFollowClick = async () => {
    if (following || followingRef.current) {
      return;
    }

    followingRef.current = true;
    setFollowing(true);
    setFollowError("");

    try {
      const result = await onToggleFollow(!isFollowing);
      if (mountedRef.current && !result.success) {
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
    <div className="ds-profile-follow-action">
      <Button
        type="button"
        variant={isFollowing ? "secondary" : "primary"}
        size="md"
        className="ds-profile-action-btn"
        disabled={following}
        loading={following}
        onClick={handleFollowClick}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </Button>
      {followError && (
        <p className="ds-profile-error" aria-live="polite">
          {followError}
        </p>
      )}
    </div>
  );
}

const Profile = () => {
  const { username } = useParams();
  const { user } = useAuth();
  const { status, profile, posts, error, reload, handleToggleFollow } =
    useProfile(username);

  if (status === "loading") {
    return (
      <div className="ds-profile-page">
        <div className="ds-profile-container">
          <div className="ds-profile-loading">
            <p className="ds-profile-muted">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="ds-profile-page">
        <div className="ds-profile-container">
          <div className="ds-surface ds-profile-state">
            <p className="ds-profile-error">{error}</p>
            <div className="ds-profile-state-actions">
              <Button type="button" variant="secondary" onClick={reload}>
                Try again
              </Button>
              <Link
                className="ds-btn ds-btn--ghost ds-btn--sm ds-profile-back-link"
                to="/"
              >
                Back to feed
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (status === "notFound") {
    return (
      <div className="ds-profile-page">
        <div className="ds-profile-container">
          <div className="ds-surface ds-profile-state">
            <p className="ds-profile-muted">User not found</p>
            <Link
              className="ds-btn ds-btn--ghost ds-btn--sm ds-profile-back-link"
              to="/"
            >
              Back to feed
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const postsCount = profile.postsCount ?? posts.length;
  const followersCount = profile.followersCount ?? 0;
  const followingCount = profile.followingCount ?? 0;
  const canFollow = Boolean(user && profile.username !== user.username);
  const isOwnProfile = Boolean(user && profile.username === user.username);

  return (
    <div className="ds-profile-page">
      <div className="ds-profile-container">
        <Link
          className="ds-btn ds-btn--ghost ds-btn--sm ds-profile-back-link"
          to="/"
        >
          Back to feed
        </Link>
        <header className="ds-profile-header">
          <div className="ds-profile-avatar-wrap">
            <Avatar
              size="xl"
              ring
              src={profile.profileImage}
              alt={`${profile.username}'s avatar`}
              name={profile.username}
            />
          </div>
          <h1 className="ds-profile-username">{profile.username}</h1>
          {(canFollow || isOwnProfile) && (
            <div className="ds-profile-actions">
              {canFollow && (
                <FollowButton
                  key={profile.username}
                  isFollowing={profile.isFollowing}
                  onToggleFollow={handleToggleFollow}
                />
              )}
              {isOwnProfile && (
                <Link
                  to="/settings/profile"
                  className="ds-btn ds-btn--secondary ds-btn--md ds-profile-edit-link"
                >
                  Edit profile
                </Link>
              )}
            </div>
          )}
          <div className="ds-profile-counts">
            <p className="ds-profile-count-item">
              {postsCount} {postsCount === 1 ? "post" : "posts"}
            </p>
            <p className="ds-profile-count-item">
              {followersCount}{" "}
              {followersCount === 1 ? "follower" : "followers"}
            </p>
            <p className="ds-profile-count-item">
              {followingCount} following
            </p>
          </div>
          {profile.bio && <p className="ds-profile-bio">{profile.bio}</p>}
        </header>

        {posts.length === 0 ? (
          <div className="ds-surface ds-profile-state">
            <p className="ds-profile-muted">No posts yet</p>
          </div>
        ) : (
          <ul className="ds-profile-grid">
            {posts.map((post) => (
              <li className="ds-profile-grid-item" key={post._id}>
                <img
                  className="ds-profile-grid-img"
                  src={post.imgUrl}
                  loading="lazy"
                  alt={post.caption || `Post by ${profile.username}`}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Profile;
