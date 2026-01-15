import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "./test-utils";
import { UserProvider } from "../contexts/UserContext";
import { useUserContext } from "../contexts/useUserContext";

const TestComponent = () => {
  const { users, addUser, deleteUser } = useUserContext();

  return (
    <div>
      <div data-testid="count">{users.length}</div>

      <button
        onClick={() =>
          addUser({
            name: "Gilar",
            username: "gilarrr",
            email: "gilar@gmail.com",
            phone: "012312312",
            address: "Menteng",
            company: "Google",
          })
        }
      >
        Add
      </button>

      <button onClick={() => users[0] && deleteUser(users[0].id)}>Delete</button>
    </div>
  );
};

describe("UserContext", () => {
  it("starts with empty users", () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });

  it("can add user", () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    fireEvent.click(screen.getByText("Add"));

    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });

  it("can delete user", () => {
    render(
      <UserProvider>
        <TestComponent />
      </UserProvider>
    );

    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Delete"));

    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });

  it("can update user", () => {
    const UpdateComponent = () => {
      const { users, addUser, updateUser } = useUserContext();

      return (
        <>
          <button
            onClick={() =>
              addUser({
                name: "Gilar",
                username: "gilarrr",
                email: "gilar@gmail.com",
                phone: "012312",
                address: "menteng",
                company: "google",
              })
            }
          >
            Add
          </button>

          <button
            onClick={() =>
              users[0] &&
              updateUser(users[0].id, {
                name: "Gilar Updated",
                username: "gilarrr",
                email: "gilar@gmail.com",
                phone: "012312",
                address: "menteng",
                company: "obs solution",
              })
            }
          >
            Update
          </button>

          <span data-testid="company">{users[0]?.company}</span>
        </>
      );
    };

    render(
      <UserProvider>
        <UpdateComponent />
      </UserProvider>
    );

    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Update"));

    expect(screen.getByTestId("company")).toHaveTextContent("obs");
  });
});