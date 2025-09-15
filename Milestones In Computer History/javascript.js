const milestones = [
 {
    name: " ENIAC",
    year: 1946,
    image: "ENIAC.jpeg",
    description: "ENIAC (Electronic Numerical Integrator and Computer) was the first general-purpose, fully electronic digital computer. It used vacuum tubes to perform calculations thousands of times faster than manual methods or mechanical calculators.",
    impact: "ENIAC demonstrated that electronic computers could handle complex mathematical problems in seconds instead of days. It replaced mechanical calculators and laid the foundation for high-speed computing. Although large and power-hungry, ENIAC proved that digital computers could solve real-world problems such as ballistics, weather prediction, and scientific research."
  },
  {
    name: "Transistor",
    year: 1947,
    image: "Transistor.jpeg",
    description: "Invented at Bell Labs, the transistor replaced bulky and fragile vacuum tubes. It was smaller, faster, more reliable, and consumed far less power.",
    impact: "The transistor revolutionized computing by drastically reducing the size and heat output of computers. This innovation made it possible to build smaller, faster, and more energy-efficient machines, opening the door to commercial and personal computers. Without the transistor, modern electronics—from smartphones to supercomputers—would not exist."
  },
  {
    name: "Integrated Circuit",
    year: 1958,
    image: "Integrated Circuit.jpeg",
    description: "Invented at Bell Labs, the transistor is a semiconductor device used to amplify or switch electronic signals. It replaced the large, fragile, and power-hungry vacuum tube as the fundamental building block of electronic circuits.",
    impact: "The transistor drastically improved computer performance by reducing size, power consumption, and heat generation. A computer that previously filled a room could be made to fit on a desk. This enabled the miniaturization of components, leading to faster signal transmission and a significant increase in the number of components that could be packed into a machine, thus improving overall processing speed and efficiency."
  },
  {
    name: "ARPANET",
    year: 1969,
    image: "ARPANET.jpeg",
    description: "ARPANET was the first operational packet-switching network, funded by the U.S. Department of Defense. It served as the foundation for today’s Internet.",
    impact: "ARPANET proved that computers could communicate across long distances and share resources. This innovation shifted computing from isolated machines to interconnected systems. It laid the groundwork for global networking, online communication, and the digital economy."
  },
  {
    name: "Microprocessor",
    year: 1971,
    image: "Microprocessor.jpeg",
    description: "The Intel 4004 was the world’s first commercial microprocessor, integrating thousands of transistors into a single chip. It combined the central processing functions of a computer into one unit.",
    impact: "The microprocessor made computers significantly smaller, cheaper, and more accessible. It transformed computers from massive machines used by governments and corporations into devices that could eventually fit in homes and offices. This milestone sparked the personal computer revolution, enabling rapid growth in software development, productivity tools, and consumer electronics."
  },
  {
    name: "IBM Personal Computer",
    year: 1981,
    image: "IBM Personal Computer.gif",
    description: "IBM introduced its first personal computer (PC), which standardized the hardware and software model for the PC industry. It made computing more accessible to businesses and homes.",
    impact: "The IBM PC accelerated the personal computing boom, creating demand for software applications, productivity tools, and games. Its standardized design allowed third-party developers to expand the ecosystem, ensuring rapid adoption. This milestone made computing a part of everyday life."
  },
  {
    name: "World Wide Web",
    year: 1991,
    image: "World Wide Web.jpeg",
    description: "Created by Tim Berners-Lee, the World Wide Web provided a system to access and share information over the Internet using hyperlinks and browsers. It replaced isolated data-sharing methods with a universal platform.",
    impact: "The Web transformed computers into global communication and information hubs. It enabled instant access to data, online collaboration, and the rise of e-commerce, social media, and cloud computing. This milestone connected billions of people worldwide, driving exponential growth in computing demand and innovation."
  },
  {
    name: "Smartphones",
    year: 2007,
    image: "Smartphones.jpeg",
    description: "Apple released the first iPhone, combining a phone, music player, Internet browser, and touchscreen into one device. It replaced traditional mobile phones with a multifunctional computing platform.",
    impact: "Smartphones turned computing into an always-available, portable experience. They transformed industries such as communication, entertainment, social media, and e-commerce. This milestone made billions of people daily computer users, driving demand for powerful processors, apps, and cloud services."
  },
  {
    name: "Cloud Computing",
    year: 2010,
    displayYear:"2010s",
    image: "Cloud Computing.jpeg",
    description: "Cloud computing introduced on-demand access to computing resources and storage over the Internet, replacing reliance on local hardware.",
    impact: "Cloud computing revolutionized performance by giving businesses and individuals scalable computing power without investing in expensive hardware. It enabled real-time collaboration, big data processing, and global service delivery. This milestone also accelerated AI development and the rise of platforms like Google Drive, AWS, and Microsoft Azure."
  },
  {
    name: "Artificial Intelligence",
    year: 1950,
    displayYear:"1950s",
    image: "Artificial Intelligence.jpeg",
    description: "Advances in machine learning, deep learning, and neural networks allowed computers to “learn” from data and perform tasks such as image recognition, speech processing, and decision-making.",
    impact: "AI greatly expanded what computers could do beyond traditional programming. It improved performance in automation, data analysis, and problem-solving. From virtual assistants to self-driving cars, AI redefined computing as not just faster, but also smarter and adaptive."
 }
];

const timeline = document.getElementById('timeline');
const sort = document.getElementById('sort');

function render(list) {
  timeline.innerHTML = '';
  list.forEach(m => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h2>${m.name}</h2>
      <div class="meta">${m.displayYear || m.year}</div>
      <div class="details">
        <img src="${m.image}" alt="${m.name}" class="milestone-img" />
        <div class="desc"><strong>Brief Description:</strong> ${m.description}</div>
        <div class="impact"><strong>Performance Impact:</strong> ${m.impact}</div>
      </div>
    `;
    card.addEventListener('click', (e) => {
  // If the click was on the image, do NOT toggle the details
  if (e.target.classList.contains('milestone-img')) return;
  card.querySelector('.details').classList.toggle('open');
});
    timeline.appendChild(card);
  });
}

function filterAndSort() {
  let filtered = milestones.slice(); // Use slice() to create a copy and avoid modifying the original array
  filtered.sort((a, b) =>
    sort.value === 'asc' ? a.year - b.year : b.year - a.year
  );
   // Image zoom on click
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("milestone-img")) {
    e.target.classList.toggle("zoomed");
  }
});
  render(filtered);

}

sort.addEventListener('change', filterAndSort);
filterAndSort();