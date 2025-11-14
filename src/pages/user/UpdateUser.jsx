export const UpdateUser = () => {
  return (
    <div className="card mx-auto card-login">
      <div className="card-body">
        <h4 className="card-title mb-4">UpdateUser</h4>
        <form>
          <div className="mb-3">
            <label className="form-label">User Name</label>
            <input
              className="form-control"
              placeholder="User Name"
              type="text"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input
              className="form-control"
              placeholder="Your First Name"
              type="text"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Last Name</label>
            <input
              className="form-control"
              placeholder="Your email"
              type="text"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="formmessage">
              Gender <span className="text-danger">*</span>
            </label>
            <select className="form-control" tabIndex="3" name="gender">
              <option selected="" disabled="">
                -- Select Gender --
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              placeholder="Your email"
              type="text"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Create password</label>
            <input
              className="form-control"
              placeholder="Password"
              type="password"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Confirm password</label>
            <input
              className="form-control"
              placeholder="Password"
              type="password"
            />
          </div>
          <div className="mb-3 col-md-12">
            <label htmlFor="formmessage">
              Role <span className="text-danger">*</span>
            </label>
            <select className="form-control" tabIndex="3" name="gender">
              <option value="">Select User Role</option>
              <option value="1">System User / Admin</option>
              <option value="5">Doctor</option>
              <option value="6">Patient </option>
              <option value="7">Users</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Profile Photo </label>
            <img
              className=" "
              src="https://doctorly-h.themesbrand.website/build/images/users/noImage.png"
            />
            <input
              type="file"
              className="form-control"
              tabIndex="8"
              name="profile_photo"
              id="profile_photo"
              style={{ display: "none" }}
            />
          </div>
        </form>
      </div>

      <div className="mb-3">
        <p className="small text-center text-muted">
          By signing up, you confirm that youve read and accepted our User
          Notice and Privacy Policy.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-12 mb-3 text-center">
          <button type="submit" className="btn btn-primary mx-auto">
            Update
          </button>
        </div>
      </div>
    </div>
  );
};
