module.exports = {
  src: "./src",
  schema: "./src/app/api/graphql/route.ts",
  exclude: ["./node_modules/**", "./.next/**"],
  language: "typescript",
  artifactDirectory: "./src/__generated__",
};
