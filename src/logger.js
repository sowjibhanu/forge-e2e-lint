export const log = {
  info: (msg, ctx = {}) => process.stdout.write(JSON.stringify({ level: "info", msg, ...ctx }) + "\n"),
  error: (msg, ctx = {}) => process.stdout.write(JSON.stringify({ level: "error", msg, ...ctx }) + "\n"),
};
