import {
	FaReact, FaVuejs, FaNodeJs, FaPython, FaPhp, FaGitAlt, FaDatabase,
} from 'react-icons/fa';
import {
	SiTailwindcss, SiBootstrap, SiDjango, SiLaravel, SiDotnet,
	SiMongodb, SiPostgresql, SiMysql, SiGraphql,
	SiVercel, SiNetlify, SiGithubactions,
} from 'react-icons/si';
import 'aos/dist/aos.css';

const SkillsList = () => {
	return (
		<section id="about" className="bg-bases text-ink py-20 px-6 md:px-24">
			<div className="max-w-6xl mx-auto">

				{/* Skills Grid */}
				<div
					className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8 mt-16"
					data-aos="fade-up"
				>
					{/* Frontend */}
					<FaReact className="text-warm text-4xl transition hover:scale-110 hover:text-highlight" title="React.js" />
					<FaVuejs className="text-warm text-4xl transition hover:scale-110 hover:text-highlight" title="Vue.js" />
					<SiTailwindcss className="text-warm text-4xl transition hover:scale-110 hover:text-highlight" title="Tailwind CSS" />
					<SiBootstrap className="text-warm text-4xl transition hover:scale-110 hover:text-highlight" title="Bootstrap" />

					{/* Backend */}
					<FaNodeJs className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="Node.js" />
					<FaPython className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="Python" />
					<SiDjango className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="Django" />
					<FaPhp className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="PHP" />
					<SiLaravel className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="Laravel" />
					<SiDotnet className="text-accent text-4xl transition hover:scale-110 hover:text-highlight" title="ASP.NET Core" />

					{/* Database */}
					<FaDatabase className="text-highlight text-4xl transition hover:scale-110" title="SQL / NoSQL" />
					<SiPostgresql className="text-highlight text-4xl transition hover:scale-110" title="PostgreSQL" />
					<SiMysql className="text-highlight text-4xl transition hover:scale-110" title="MySQL" />
					<SiMongodb className="text-highlight text-4xl transition hover:scale-110" title="MongoDB" />

					{/* DevOps & Tools */}
					<SiGraphql className="text-primary text-4xl transition hover:scale-110" title="GraphQL" />
					<FaGitAlt className="text-primary text-4xl transition hover:scale-110" title="Git" />
					<SiGithubactions className="text-primary text-4xl transition hover:scale-110" title="GitHub Actions" />
					<SiVercel className="text-primary text-4xl transition hover:scale-110" title="Vercel" />
					<SiNetlify className="text-primary text-4xl transition hover:scale-110" title="Netlify" />
				</div>
			</div>
		</section>
	);
};

export default SkillsList;
