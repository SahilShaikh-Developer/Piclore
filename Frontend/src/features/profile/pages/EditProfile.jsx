import { useRef } from "react";
import { Link, useNavigate } from "react-router";
import { Avatar, Button, TextField } from "../../../design-system";
import { useEditProfile } from "../hooks/useEditProfile";
import "../style/editProfile.scss";

const EditProfile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const {
    user,
    bio,
    setBio,
    file,
    previewUrl,
    fileError,
    saveError,
    saving,
    canSave,
    selectFile,
    clearFile,
    handleSave,
  } = useEditProfile();

  if (!user) {
    return null;
  }

  const profilePath = `/profile/${encodeURIComponent(user.username)}`;

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] ?? null;
    const accepted = selectFile(selected);
    if (!accepted && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClearFile = () => {
    clearFile();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await handleSave();
    if (result.success) {
      navigate(profilePath);
    }
  };

  return (
    <div className="ds-edit-profile-page">
      <section className="ds-edit-profile-container">
        <h1 className="ds-edit-profile-title">Edit profile</h1>

        <div className="ds-surface ds-edit-profile-panel">
          <form className="ds-edit-profile-form" onSubmit={handleSubmit}>
            <div className="ds-edit-profile-avatar-row">
              <Avatar
                size="xl"
                ring
                src={previewUrl || user.profileImage}
                alt={`${user.username}'s avatar`}
                name={user.username}
              />
              <div className="ds-edit-profile-file-controls">
                <label className="ds-edit-profile-label" htmlFor="avatar">
                  Profile picture
                </label>
                <input
                  ref={fileInputRef}
                  id="avatar"
                  className="ds-edit-profile-file-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={saving}
                  onChange={handleFileChange}
                />
                <p className="ds-edit-profile-helper">
                  JPEG, PNG, WebP or GIF, up to 5 MB
                </p>
                {file && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="ds-edit-profile-clear-btn"
                    disabled={saving}
                    onClick={handleClearFile}
                  >
                    Clear selected
                  </Button>
                )}
                {fileError && (
                  <p className="ds-edit-profile-error" aria-live="polite">
                    {fileError}
                  </p>
                )}
              </div>
            </div>

            <TextField
              multiline
              rows={4}
              id="bio"
              label="Bio"
              maxLength={150}
              value={bio}
              disabled={saving}
              counter={`${bio.length}/150`}
              onChange={(e) => setBio(e.target.value)}
            />

            {saveError && (
              <p className="ds-edit-profile-error" aria-live="polite">
                {saveError}
              </p>
            )}

            <div className="ds-edit-profile-actions">
              <Link
                className="ds-btn ds-btn--secondary ds-btn--md ds-edit-profile-cancel"
                to={profilePath}
              >
                Cancel
              </Link>
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={saving}
                disabled={!canSave}
                className="ds-edit-profile-save"
              >
                {saving ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default EditProfile;
