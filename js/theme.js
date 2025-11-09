(function () {
	document.addEventListener("DOMContentLoaded", function () {
		const JOB_DATA = {
			"backend-engineer": {
				title: "Senior Backend Engineer",
				location: "Hybrid · London or Remote UK/EMEA",
				team: "Platform Engineering",
				openings: "2",
				stack: "Kotlin · Node.js · PostgreSQL · AWS",
				summary:
					"Design, build, and evolve high-throughput payment processing services that power millions of secure transactions every month.",
				highlights: [
					"Architect resilient, event-driven microservices with observability and automated recovery baked in.",
					"Collaborate with product and compliance on roadmap shaping, translating regulation into lovable user experiences.",
					"Mentor engineers, lead technical design reviews, and raise the bar for coding standards across the guild."
				]
			},
			"frontend-engineer": {
				title: "Senior Frontend Engineer",
				location: "Remote · UK & Europe ±3h",
				team: "Digital Experience",
				openings: "2",
				stack: "React · TypeScript · Vite · GraphQL",
				summary:
					"Own customer-facing experiences across onboarding, dashboards, and growth experiments with accessibility at the core.",
				highlights: [
					"Ship performant, component-driven interfaces with design tokens and visual regression testing.",
					"Turn complex financial workflows into guided experiences, partnering closely with design and research.",
					"Champion frontend architecture, from state management patterns to CI tooling and preview environments."
				]
			},
			"qa-lead": {
				title: "QA Lead",
				location: "Hybrid · London",
				team: "Quality Engineering",
				openings: "1",
				stack: "Playwright · Postman · Gatling · AWS",
				summary:
					"Scale quality practices across squads by combining automated testing, risk-based test strategies, and proactive monitoring.",
				highlights: [
					"Build and maintain automated test suites across API, web, and mobile touchpoints.",
					"Introduce shift-left practices, embed QA advocates in squads, and facilitate exploratory testing.",
					"Own release readiness, incident retrospectives, and continuous improvement initiatives."
				]
			},
			"product-designer": {
				title: "Product Designer",
				location: "Remote · Global",
				team: "Product Design",
				openings: "Talent pool",
				stack: "Figma · FigJam · Maze · Motion",
				summary:
					"We’re building our next design chapter. Submit your portfolio to be first in line when new opportunities open.",
				highlights: [
					"Create intuitive flows for complex fintech use cases, from KYC to multi-party approvals.",
					"Run discovery sprints, synthesize research, and partner with data to validate hypotheses.",
					"Craft design systems and motion guidelines that scale across products and platforms."
				]
			},
			"people-partner": {
				title: "People Operations Partner",
				location: "Hybrid · London",
				team: "People & Culture",
				openings: "1",
				stack: "BambooHR · Notion · Deel · Lattice",
				summary:
					"Level up the employee experience—from onboarding to performance cycles—while supporting leaders across multiple time zones.",
				highlights: [
					"Design and deliver people programs covering onboarding, mobility, and total rewards.",
					"Coach managers, facilitate feedback rituals, and partner with leadership on org planning.",
					"Implement data-informed practices that keep Kron values alive as we scale globally."
				]
			},
			"data-analyst": {
				title: "Product Data Analyst",
				location: "Remote · GMT ±4h",
				team: "Data & Insights",
				openings: "1",
				stack: "dbt · Snowflake · Hex · Looker",
				summary:
					"Unlock product opportunities by translating signal from large volumes of transactional and behavioral data.",
				highlights: [
					"Build trusted dashboards and experimentation frameworks for product squads.",
					"Partner with engineering to design data models that enable near real-time insights.",
					"Tell compelling stories with data that influence roadmap and growth strategy."
				]
			}
		};

		const jobCards = document.querySelectorAll(".position-job[data-role]");
		const popup = document.getElementById("jobs-popup");
		const titleRole = popup ? popup.querySelector(".popup__title-role") : null;
		const titleLocation = popup ? popup.querySelector(".popup__title-location") : null;
		const metaTeam = popup ? popup.querySelector(".popup__meta-team") : null;
		const metaOpenings = popup ? popup.querySelector(".popup__meta-openings") : null;
		const metaStack = popup ? popup.querySelector(".popup__meta-stack") : null;
		const summary = popup ? popup.querySelector(".popup__summary") : null;
		const highlightsList = popup ? popup.querySelector(".popup__highlights") : null;
		const formRoleLabel = document.querySelector(".form__selected-role");
		const formRoleInput = document.getElementById("job-role-input");

		let activeRole = null;

		function renderJob(roleKey) {
			if (!popup) return;
			const job = JOB_DATA[roleKey];
			if (!job) return;

			activeRole = roleKey;

			if (titleRole) titleRole.textContent = job.title;
			if (titleLocation) titleLocation.textContent = job.location;
			if (metaTeam) metaTeam.textContent = job.team;
			if (metaOpenings) metaOpenings.textContent = job.openings;
			if (metaStack) metaStack.textContent = job.stack;
			if (summary) summary.textContent = job.summary;

			if (highlightsList) {
				highlightsList.innerHTML = "";
				job.highlights.forEach(function (item) {
					const li = document.createElement("li");
					li.className = "triangeled-list__item";
					li.textContent = item;
					highlightsList.appendChild(li);
				});
			}

			if (formRoleLabel) formRoleLabel.textContent = job.title;
			if (formRoleInput) formRoleInput.value = job.title;
		}

		jobCards.forEach(function (card) {
			card.addEventListener("click", function () {
				const roleKey = card.getAttribute("data-role");
				renderJob(roleKey);
			});

			card.addEventListener("keydown", function (event) {
				if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					card.click();
				}
			});
		});

		if (jobCards.length) {
			const firstRole = jobCards[0].getAttribute("data-role");
			renderJob(firstRole);
		}

		document.addEventListener("afterPopupOpen", function (event) {
			const popupInstance = event.detail?.popup;
			if (!popupInstance) return;
			if (popupInstance.targetOpen?.element?.id === "jobs-popup" && activeRole) {
				renderJob(activeRole);
			}
		});

		const netlifyForms = document.querySelectorAll("form[data-netlify]");
		netlifyForms.forEach(function (form) {
			form.addEventListener("submit", function () {
				form.classList.add("form--submitting");
			});
		});
	});
})();

