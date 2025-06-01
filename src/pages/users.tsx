import { Layout } from "../components/layout";

type User = {
  user_id: string;
};

type UsersProps = {
  results: User[];
};

const UsersPage = ({ results }: UsersProps) => (
  <Layout>
    <div>
      <h1>ユーザー一覧</h1>
      <ul>
        {results.map((row) => (
          <li key={row.user_id}>
            <a href={`/users/${row.user_id}/images`}>{row.user_id}</a>
          </li>
        ))}
      </ul>{" "}
    </div>
  </Layout>
);

export default UsersPage;
