import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { Button, TextField } from "../../../design-system";
import { usePost } from "../hooks/use.post";
import "../style/createpost.scss";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const postImageInputFieldRef = useRef(null);

  const navigate = useNavigate();

  const { loading, handleCreatePost } = usePost();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const file = postImageInputFieldRef.current.files[0];
    if (!file) {
      setError("Please select an image.");
      return;
    }

    const result = await handleCreatePost(file, caption);
    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }
  }

  return (
    <div className="ds-create-post-page">
      <section className="ds-create-post-container">
        <h1 className="ds-create-post-title">Create Post</h1>

        <div className="ds-surface ds-create-post-panel">
          <form className="ds-create-post-form" onSubmit={handleSubmit}>
            <div className="ds-create-post-picker-group">
              <label
                className="ds-btn ds-btn--secondary ds-btn--md ds-create-post-picker"
                htmlFor="postImage"
              >
                Select Image
              </label>
              <input
                ref={postImageInputFieldRef}
                hidden
                type="file"
                name="postImage"
                id="postImage"
                accept="image/*"
                onChange={(event) =>
                  setFileName(event.target.files?.[0]?.name ?? "")
                }
              />
              {fileName && (
                <p className="ds-create-post-filename">{fileName}</p>
              )}
              {error && (
                <p className="ds-create-post-error" aria-live="polite">
                  {error}
                </p>
              )}
            </div>

            <TextField
              multiline
              rows={4}
              label="Caption"
              name="caption"
              id="caption"
              placeholder="Enter Caption"
              value={caption}
              onChange={(e) => {
                setCaption(e.target.value);
              }}
            />

            <div className="ds-create-post-actions">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={loading}
                disabled={loading}
                className="ds-create-post-submit"
              >
                {loading ? "Creating..." : "Create Post"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CreatePost;
