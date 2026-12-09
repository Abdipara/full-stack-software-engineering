
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Abdurehman Mohammed",
    location: "Kenya",
    goals: [
        "Improve my full-stack software engineering skills",
        "Learn TypeScript",
        "Build useful software applications"
    ],
    githubUrl: "https://github.com/Abdipara"
};

function introduce(member: CohortMember): string {
    return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
