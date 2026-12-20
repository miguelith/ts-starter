function main(): void {
  const projectName = "support.ai";
  welcome(projectName);
}

function welcome(name: string): void {
  console.log("Hello, " + name.toLowerCase());
}

main();
