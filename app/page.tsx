'use client'
import "@radix-ui/themes/styles.css";

import * as Dialog from '@radix-ui/react-dialog'
import { Flex, Text, Button } from "@radix-ui/themes";

import { Theme } from "@radix-ui/themes";

export default function Page() {
	return (
		<Theme>
			{/* Replace <MyApp /> with actual page content or components */}
			<Flex align="center" justify="center" style={{ minHeight: "100vh" }}>
						<Text size="6" weight="bold">Welcome to the Projects App</Text>
					</Flex>
		</Theme>
	);
}