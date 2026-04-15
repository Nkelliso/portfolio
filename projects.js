/*
 * ============================================
 * PROJECT DATA — Edit this file to add/update projects
 * ============================================
 *
 * To add a new project:
 *   1. Copy one of the project objects below
 *   2. Paste it at the end of the array
 *   3. Fill in your details
 *   4. Add your images to the /images/ folder
 *   5. Done — the homepage and detail pages update automatically
 *
 * Image tips:
 *   - Thumbnail: ~600x400px, used on homepage cards
 *   - Gallery images: any size, shown on detail page
 *   - Use descriptive filenames (e.g., "rwanda-pipeline-3d-view.png")
 *   - Supported formats: .png, .jpg, .webp
 */

const projects = [
  {
    id: "rwanda-pipeline",
    title: "Rwanda Water Pipeline Distribution & Chlorination System",
    shortTitle: "Rwanda Water Pipeline",
    date: "May 2026",
    status: "In Progress — Refining hydraulic modeling",
    location: "Western Rwanda",
    thumbnail: "images/rwanda%203d%20pipeline%20.png",
    summary: "Surveyed and modeled a water pipeline distribution and chlorination system for a remote school in western Rwanda, integrating elevation data for hydraulic analysis and stakeholder presentation.",
    description: [
      "Designed and modeled a complete water pipeline distribution and chlorination system for a remote school in western Rwanda as part of UVM Engineers Without Borders. The project required field surveying to collect accurate topographic and infrastructure data, which was used to develop both proposed and final pipeline routes.",
      "Built a 3D pipeline model in ArcGIS Pro incorporating elevation data critical for hydraulic grade line analysis. The model served as a communication tool for stakeholders, clearly showing how gravity-fed flow would move water through the system across varied terrain.",
      "Planned and refined individual pipeline sections to accommodate tapstands, chlorination tanks, and holding chambers. Each component was positioned based on hydraulic requirements and community access needs. Hydraulic modeling in HydroCAD and detailed construction drawings in AutoCAD are currently being finalized."
    ],
    tools: ["ArcGIS Pro", "HydroCAD", "AutoCAD"],
    outcomes: [
      "Delivered stakeholder-ready 3D pipeline visualization",
      "Mapped final pipeline route integrating field survey data",
      "Designed chlorination and distribution infrastructure layout",
      "Hydraulic modeling ongoing for construction-ready deliverables"
    ],
    images: [
      { src: "images/rwanda%203d%20pipeline%20.png", alt: "3D pipeline route visualization" }
    ],
    documents: [
      { name: "Kajinge Pipeline Layout", src: "images/Kajinge_Pipeline_Layout.pdf" },
      { name: "Lower Kajinge Pipeline", src: "images/LowerKajingePipeline.pdf" },
      { name: "Middle Pipeline Layout", src: "images/Middle_Pipeline_Layout.pdf" },
      { name: "Upper Pipeline Layout (Final)", src: "images/Upper_Layout_Final.pdf" }
    ]
  },
  {
    id: "uvm-elevation-mapping",
    title: "UVM GPS Elevation Mapping & Digital Elevation Model",
    shortTitle: "UVM Elevation Mapping",
    date: "May 2025",
    status: "Completed",
    location: "University of Vermont Campus",
    thumbnail: "images/surveying_dem_points.png",
    summary: "Aggregated GPS survey data to build a kriging-interpolated digital elevation model (DEM) for construction planning and field examination at UVM.",
    description: [
      "Collected and aggregated GPS elevation data using professional surveying equipment to build an accurate terrain model of a UVM campus field. The goal was to produce a reliable digital elevation model (DEM) that could support construction planning and site examination decisions.",
      "Applied kriging interpolation in ArcGIS Pro to transform discrete survey points into a continuous raster surface. Kriging was selected for its ability to provide statistically optimal predictions of elevation between sample points, producing both a prediction surface and associated error estimates.",
      "Generated 3D visualizations and 2D plan-view maps of the DEM for presentation to project stakeholders. The deliverables provided a clear picture of terrain variation across the site, supporting grading decisions and drainage analysis."
    ],
    tools: ["ArcGIS Pro", "GPS Surveying Equipment"],
    outcomes: [
      "Produced kriging-interpolated DEM from field survey data",
      "Created 3D terrain visualization for stakeholder presentation",
      "Delivered plan-view elevation maps for construction planning",
      "Demonstrated survey-to-model GIS workflow"
    ],
    images: [
      { src: "images/Contours.jpg", alt: "Topographic contour map generated from digital elevation model" },
      { src: "images/surveying_dem_points.png", alt: "GPS survey data points collected on UVM campus field" }
    ]
  },
  {
    id: "uvm-runoff-monitoring",
    title: "UVM Campus Stormwater Runoff Analysis",
    shortTitle: "UVM Runoff Analysis",
    date: "November 2025",
    status: "Completed",
    location: "University of Vermont Campus",
    thumbnail: "images/LayoutP.jpg",
    summary: "Created a runoff coefficient overlay in ArcGIS Pro to quantify stormwater runoff and assess environmental and water damage risk for a section of UVM's campus.",
    description: [
      "Developed a stormwater runoff analysis for a section of UVM's campus using ArcGIS Pro. The project aimed to quantify runoff volumes by calculating composite runoff coefficients across different land cover types — impervious surfaces, green space, rooftops, and paved areas.",
      "Built a GIS overlay combining land use classification with runoff coefficient values to produce a spatially explicit runoff model. The overlay allowed precise identification of high-runoff zones and their downstream impact areas, supporting environmental damage and water management assessments.",
      "Used HydroCAD to validate runoff calculations and model peak discharge for design storm events. The combined GIS and hydrologic modeling approach provided actionable data on stormwater behavior across the study area."
    ],
    tools: ["ArcGIS Pro", "HydroCAD"],
    outcomes: [
      "Mapped runoff coefficients across campus land cover types",
      "Identified high-runoff zones and downstream impact areas",
      "Validated stormwater volumes with HydroCAD modeling",
      "Quantified environmental and water damage risk"
    ],
    images: [
      { src: "images/LayoutP.jpg", alt: "Runoff coefficient plan view overlay of UVM campus section" },
      { src: "images/LayoutR.jpg", alt: "Stormwater runoff impact area map" },
      { src: "images/Layouti.jpg", alt: "Land cover classification and composite runoff analysis" }
    ],
    documents: [
      { name: "Runoff & Land Coverage Analysis", src: "images/runoff%20and%20land%20coverage.pdf" }
    ]
  }
];

/* ============================================
 * RENDERING ENGINE — No need to edit below
 * ============================================ */

function getProjectById(id) {
  return projects.find(p => p.id === id);
}

function renderProjectCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = projects.map(project => `
    <a href="project-detail.html?id=${project.id}" class="project-card" aria-label="View ${project.title}">
      <div class="card-image-wrap">
        <img
          src="${project.thumbnail}"
          alt="${project.title} thumbnail"
          loading="lazy"
          onerror="this.parentElement.innerHTML='<div class=\\'card-placeholder\\'><span>${project.shortTitle.charAt(0)}</span></div>'"
        />
      </div>
      <div class="card-body">
        <span class="card-date">${project.date}</span>
        <h3 class="card-title">${project.shortTitle}</h3>
        <p class="card-summary">${project.summary}</p>
        <div class="card-tools">
          ${project.tools.map(t => `<span class="tool-tag">${t}</span>`).join('')}
        </div>
      </div>
    </a>
  `).join('');
}

function renderProjectDetail(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = getProjectById(id);

  if (!project) {
    container.innerHTML = `
      <div class="detail-not-found">
        <h2>Project not found</h2>
        <p>The project you're looking for doesn't exist.</p>
        <a href="index.html" class="btn-primary">Back to Portfolio</a>
      </div>`;
    return;
  }

  document.title = `${project.title} — Nathan Kellison-Miller Portfolio`;

  const statusClass = project.status.toLowerCase().includes('in progress') ? 'status-active' : 'status-complete';

  const documentsHTML = project.documents && project.documents.length ? `
    <section class="detail-documents" aria-label="Project documents">
      <h2>Project Documents</h2>
      <div class="document-list">
        ${project.documents.map(doc => `
          <a href="${doc.src}" target="_blank" rel="noopener" class="document-link">
            ${doc.name} &rarr;
          </a>
        `).join('')}
      </div>
    </section>
  ` : '';

  container.innerHTML = `
    <article class="project-detail">
      <div class="detail-header">
        <a href="index.html" class="back-link" aria-label="Back to all projects">&larr; All Projects</a>
        <h1>${project.title}</h1>
        <div class="detail-meta">
          <span class="meta-item"><strong>Date:</strong> ${project.date}</span>
          <span class="meta-item"><strong>Location:</strong> ${project.location}</span>
          <span class="meta-item ${statusClass}"><strong>Status:</strong> ${project.status}</span>
        </div>
        <div class="detail-tools">
          ${project.tools.map(t => `<span class="tool-tag">${t}</span>`).join('')}
        </div>
      </div>

      <section class="detail-description" aria-label="Project description">
        ${project.description.map(p => `<p>${p}</p>`).join('')}
      </section>

      <section class="detail-outcomes" aria-label="Key outcomes">
        <h2>Key Outcomes</h2>
        <ul>
          ${project.outcomes.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </section>

      <section class="detail-gallery" aria-label="Project images">
        <h2>Project Maps &amp; Figures</h2>
        <div class="gallery-grid">
          ${project.images.map(img => `
            <figure class="gallery-item">
              <img
                src="${img.src}"
                alt="${img.alt}"
                loading="lazy"
                onerror="this.parentElement.innerHTML='<div class=\\'gallery-placeholder\\'><p>Image: ${img.alt}</p><p class=\\'placeholder-note\\'>Add ${img.src.split('/').pop()} to the images folder</p></div>'"
              />
              <figcaption>${img.alt}</figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      ${documentsHTML}
    </article>`;
}
