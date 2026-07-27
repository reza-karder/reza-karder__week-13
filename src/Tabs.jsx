import { useState } from "react";
import styles from "./Tabs.module.css"

const tabs = [
	{
		id: crypto.randomUUID(),
		title: "Tab 1",
		content: {
			title: "Content 1",
			description:
				"Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere aliquam vel ipsam aut error blanditiis dolorum magni. Eligendi exercitationem quaerat, est, ullam sunt beatae aspernatur molestias quam quisquam iusto corrupti?",
		},
	},
	{
		id: crypto.randomUUID(),
		title: "Tab 2",
		content: {
			title: "Content 2",
			description:
				"Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere aliquam vel ipsam aut error blanditiis dolorum magni. Eligendi exercitationem quaerat, est, ullam sunt beatae aspernatur molestias quam quisquam iusto corrupti?",
		},
	},
	{
		id: crypto.randomUUID(),
		title: "Tab 3",
		content: {
			title: "Content 3",
			description:
				"Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere aliquam vel ipsam aut error blanditiis dolorum magni. Eligendi exercitationem quaerat, est, ullam sunt beatae aspernatur molestias quam quisquam iusto corrupti?",
		},
	},
	{
		id: crypto.randomUUID(),
		title: "Tab 4",
		content: {
			title: "Content 4",
			description:
				"Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere aliquam vel ipsam aut error blanditiis dolorum magni. Eligendi exercitationem quaerat, est, ullam sunt beatae aspernatur molestias quam quisquam iusto corrupti?",
		},
	},
];

function Tabs() {
	const [selectedTabId, setSelectedTabId] = useState(tabs[0].id);
	const selectedTab = tabs.find((tab) => tab.id === selectedTabId);

	return (
		<div className={styles.tabs}>
			<div className={styles.tabs__buttons}>
				{tabs.map((tab) => (
					<TabButton
						key={tab.id}
						title={tab.title}
						isSelected={selectedTabId === tab.id}
            onSelect={() => setSelectedTabId(tab.id)}
					/>
				))}
			</div>
			<TabPanel {...selectedTab.content} />
		</div>
	);
}

function TabButton({ onSelect, title, isSelected }) {
	return (
		<button
			className={`${styles.tabs__button} ${isSelected ? styles.selected : ""}`}
			onClick={onSelect}
		>
			{title}
		</button>
	);
}

function TabPanel({ title, description }) {
	return (
		<div className={styles.tabs__panel}>
			<h1 className={styles.tabs__title}>{title}</h1>
			<p className={styles.tabs__desc}>{description}</p>
		</div>
	);
}

export default Tabs;
