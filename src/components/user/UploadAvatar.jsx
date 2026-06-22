import React, { useState, useEffect } from "react";
import { useUploadAvatarMutation } from "../../redux/userApi";
import UserLayout from "../../layout/UserLayout";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const UploadAvatar = () => {
  const navigate = useNavigate();

  // ✅ Get logged in user
  const { user } = useSelector((state) => state.user);

  // ✅ RTK Query mutation
  const [
    uploadAvatar,
    {
      isLoading,
      isSuccess,
      error,
    },
  ] = useUploadAvatarMutation();

  // ✅ States
  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState(
    user?.avatar?.url || "/images/default_avatar.jpg"
  );

  // ✅ File change handler
  const onChange = (e) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatarPreview(reader.result);
        setAvatar(reader.result);
      }
    };

    reader.readAsDataURL(e.target.files[0]);
  };

  // ✅ Success & Error handling
  useEffect(() => {
    if (isSuccess) {
      toast.success("Avatar uploaded successfully");

      navigate("/me/profile");
    }

    if (error) {
      toast.error(error?.data?.message || "Upload failed");
    }
  }, [isSuccess, error, navigate]);

  // ✅ Submit handler
  const submitHandler = (e) => {
    e.preventDefault();

    if (!avatar) {
      toast.error("Please select avatar");
      return;
    }

    uploadAvatar({ avatar });
  };

  return (
    <UserLayout>
      <div className="row wrapper justify-content-center mt-5">
        <div className="col-12 col-md-8 col-lg-6">

          <form
            className="shadow rounded bg-body p-4"
            onSubmit={submitHandler}
          >
            <h2 className="mb-4">Upload Avatar</h2>

            <div className="mb-3">
              <div className="d-flex align-items-center">

                {/* Avatar Preview */}
                <div className="me-3">
                  <figure className="avatar item-rtl">
                    <img
                      src={avatarPreview}
                      className="rounded-circle"
                      alt="Avatar Preview"
                      width="80"
                      height="80"
                    />
                  </figure>
                </div>

                {/* File Input */}
                <div className="w-100">
                  <label
                    htmlFor="customFile"
                    className="form-label"
                  >
                    Choose Avatar
                  </label>

                  <input
                    type="file"
                    className="form-control"
                    id="customFile"
                    accept="image/*"
                    onChange={onChange}
                  />
                </div>

              </div>
            </div>

            {/* Submit Button */}
            <button
              id="register_button"
              type="submit"
              className="btn btn-primary w-100 py-2"
              disabled={isLoading}
            >
              {isLoading ? "Uploading..." : "Upload"}
            </button>

          </form>

        </div>
      </div>
    </UserLayout>
  );
};

export default UploadAvatar;