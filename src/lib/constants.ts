export interface CardItem {
  title: string;
  icon: string; 
  href?: string;
  body?: string;
}

export interface CardSection {
  heading?: string;
  items: CardItem[];
}

export const cardSections: CardSection[] = [
	{
		items: [
			{
				title: 'Website',
				icon: 'codicon:globe',
				href: 'https://www.jeffersonrj.com?ref=links.jeffersonrj.com',
				body: 'jeffersonrj.com'
			},
			{
				title: 'Email',
				icon: 'mdi:email',
				href: 'mailto:hi@jeffersonrj.com',
				body: 'hi@jeffersonrj.com'
			},
			{ title: 'Github', icon: 'akar-icons:github-fill', href: 'https://github.com/jeffersonrj14' },
			// { title: 'Discord', icon: 'akar-icons:discord-fill', href: 'https://discordapp.com/users/' },
			{ title: 'Twitter', icon: 'codicon:twitter', href: 'https://x.com/jeffersonrj14' }
		]
	},
	// {
	// 	heading: 'Support',
	// 	items: [{ title: 'Ko-Fi', icon: 'simple-icons:kofi', href: 'https://ko-fi.com/' }]
	// }
]
