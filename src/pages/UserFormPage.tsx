import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../features/user/userSlice";

interface FormData {
  name: string;
  email: string;
}

const UserFormPage = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const dispatch = useDispatch();

  const onSubmit = (data: FormData) => {
    dispatch(addUser(data));
    reset();
  };

  return (
    <div>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Name"
          {...register("name", { required: true })}
        />

        <input
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <button type="submit">Save</button>

      </form>
    </div>
  );
};

export default UserFormPage;