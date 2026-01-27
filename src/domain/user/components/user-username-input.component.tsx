interface UserUsernameInputProps {
	username: string;
	onUsernameChange: (username: string) => void;
}

export const UserUsernameInput = ({
  username,
  onUsernameChange,
}: UserUsernameInputProps) => (
  <div className="mt-5 w-full">
    <label
      htmlFor="username"
      className="block text-left text-xs font-medium text-zinc-600"
    >
				Username
    </label>
    <input
      value={username}
      id="username"
      onChange={(e) => onUsernameChange(e.target.value)}
      className="mt-1 w-full rounded-md border border-brand-border-gray px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400"
      placeholder="octocat"
    />
    <p className="mt-2 text-xs text-zinc-500">
				Dica: pressione Enter na busca para aplicar.
    </p>
  </div>
);
