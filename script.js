fetch("projects.json")
  .then(res => res.json())
  .then(data => {
    const nav = document.getElementById("menu");
    data.projects.forEach(folder => {
      const link = document.createElement("a");
      link.href = `${folder}/`;
      link.textContent = folder;
      nav.appendChild(link);
    });
  });