<script setup lang="ts">
const projects = [
  { title: 'Logo Design', category: 'Brand identity', image: '/img/logo%20i%20edit%20for%20client.png', class: 'tall' },
  { title: 'Campaign Poster', category: 'Social media creative', image: '/img/poster.png', class: '' },
  { title: 'Digital Poster', category: 'Visual design', image: '/img/poster1.png', class: '' },
  { title: 'Brand Story', category: 'Marketing design', image: '/img/poster2.png', class: 'wide' }
]

const videos = [
  { title: 'Product Advertisement', id: '1ioz2zeXPeNruirIJW9noCCncZS4-zlX3' },
  { title: 'Product Advertisement', id: '1M8o-D3fuuznze1aIS1u23-31m8ECXdXI' },
  { title: 'Product Advertisement', id: '1SM-BM5LrYOCRJESpn_4--FpcvKBQiJh-' }
]

const skills = ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'Blender 3D', 'Canva', 'CapCut', 'Python', 'Java', 'C++', 'Microsoft Office']

const toolLogos = [
  { name: 'Adobe Premiere Pro', image: '/img/Pemiere.png' }, { name: 'Adobe After Effects', image: '/img/after-effects.png' },
  { name: 'Adobe Photoshop', image: '/img/photoshop.png' }, { name: 'Adobe Illustrator', image: '/img/Illustrator-Logo.png' },
  { name: 'Blender', image: '/img/Blender-Symbol.png' }, { name: 'Canva', image: '/img/canva.png' },
  { name: 'Microsoft Excel', image: '/img/Microsoft-Excel-Logo.png' }, { name: 'Microsoft PowerPoint', image: '/img/microsoft-powerpoint-logo.png' },
  { name: 'Microsoft Word', image: '/img/Microsoft-Word-Logo.png' }
]
</script>

<style>
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: .7rem;
  margin-top: 1.5rem;
  position: relative;
  z-index: 1;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  padding: .75rem 1rem;
  font: 700 .68rem 'DM Mono', monospace;
  letter-spacing: .04em;
  text-decoration: none;
  text-transform: uppercase;
  transition: transform .2s ease, background .2s ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-primary {
  background: var(--ink);
  color: var(--paper);
}

.button-primary span {
  color: var(--acid);
  font-size: 1.1rem;
}

.button-secondary {
  border: 1px solid var(--ink);
  color: var(--ink);
}

.button-secondary:hover {
  background: var(--paper);
}

.button-secondary span {
  color: #ff5638;
  font-size: 1.1rem;
}

.hero-orb {
  object-fit: cover;
  object-position: center;
  background: transparent;
  border: 10px solid var(--acid);
  box-shadow: 0 0 0 1px var(--ink);
  mix-blend-mode: normal;
}

@media (max-width: 700px) {
  .hero-orb {
    border-width: 7px;
  }
}

.video-card iframe { display: block; width: 100%; aspect-ratio: 9 / 16; border: 0; background: #202020; }
</style>

<template>
  <div>
    <div class="grain" />
    <header class="nav">
      <a class="brand" href="#top">CLT<span>.</span></a>
      <nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a class="nav-cta" href="#contact">Let's work <span>↗</span></a>
    </header>
    <main id="top">
      <section class="hero section">
        <p class="eyebrow">Creative portfolio / 2026</p>
        <h1>Stories made to<br><em>move</em> people.</h1>
        <div class="hero-actions"><a class="button button-primary" href="/resume%26cert/CV.pdf" download>Download CV
            <span>↓</span></a><a class="button button-secondary" href="/resume%26cert/NC3.pdf" target="_blank"
            rel="noopener">View NC III certificate <span>↗</span></a></div>
        <div class="hero-bottom">
          <p>I'm <strong>Charles Lawrence I. Tadeo</strong> — a video editor, web developer, and social media manager
            creating work that earns attention.</p><a class="scroll" href="#work">Scroll to explore <span>↓</span></a>
        </div>
        <img class="hero-orb" src="/img/displayphoto.jpg" alt="Charles Lawrence I. Tadeo">
      </section>
      <section id="work" class="section work">
        <div class="section-head">
          <p class="eyebrow">Selected work</p>
          <h2>Designed for<br>the <em>feed</em> & beyond.</h2>
        </div>
        <div class="projects">
          <article v-for="project in projects" :key="project.title" class="project" :class="project.class"><img
              :src="project.image" :alt="project.title">
            <div class="project-info">
              <p>{{ project.category }}</p>
              <h3>{{ project.title }}</h3>
            </div>
          </article>
        </div>
      </section>
      <section class="section motion">
        <div class="section-head">
          <p class="eyebrow">Motion work</p>
          <div>
            <h2>Advertising in<br><em>motion.</em></h2>
            <p class="section-copy">Product advertising edits produced for engaging, fast-paced social content.</p>
          </div>
        </div>
        <div class="videos">
          <article v-for="(video, index) in videos" :key="video.id" class="video-card"><iframe
              :src="`https://drive.google.com/file/d/${video.id}/preview`" :title="`${video.title} ${index + 1}`"
              loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen />
            <p>{{ video.title }} <span>0{{ index + 1 }}</span></p>
          </article>
        </div>
      </section>
      <section id="about" class="section about">
        <div class="tool-collage" aria-hidden="true"><img v-for="logo in toolLogos" :key="logo.name" :src="logo.image"
            :alt="logo.name"></div>
        <p class="eyebrow">What I bring</p>
        <div class="about-grid">
          <h2>Creative thinking,<br>technical <em>craft.</em></h2>
          <div>
            <p>From the first concept to the final publish, I turn ideas into clear, high-impact digital experiences.
            </p>
            <div class="skills"><span v-for="skill in skills" :key="skill">{{ skill }}</span></div>
          </div>
        </div>
      </section>
      <section id="contact" class="section contact">
        <p class="eyebrow">Available for opportunities</p>
        <h2>Have a story<br>to <em>tell?</em></h2>
        <a href="mailto:lancetadeo2003@gmail.com">Let's talk <span>
            ↗</span></a>
        <p class="contact-note"> <strong>lancetadeo2003@gmail.com</strong></p>
      </section>
    </main>
    <footer><a class="brand" href="#top">CLT<span>.</span></a>
      <p>© 2026 Charles Lawrence I. Tadeo</p>
      <p>Video • Web • Social</p>
    </footer>
  </div>
</template>
