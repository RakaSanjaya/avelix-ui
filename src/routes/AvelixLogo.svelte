<script lang="ts">
	let { class: className = 'size-7' }: { class?: string } = $props();
	const uid = $props.id();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 256 256"
	fill="none"
	aria-hidden="true"
	class={className}
>
	<defs>
		<linearGradient id={`${uid}-orange`} x1="40" y1="220" x2="152" y2="32" gradientUnits="userSpaceOnUse">
			<stop offset="0%" stop-color="#FF3D00" />
			<stop offset="55%" stop-color="#FF6B1A" />
			<stop offset="100%" stop-color="#FFA024" />
		</linearGradient>
		<linearGradient id={`${uid}-orange-loop`} x1="34" y1="126" x2="196" y2="218" gradientUnits="userSpaceOnUse">
			<stop offset="0%" stop-color="#FF8E26" />
			<stop offset="100%" stop-color="#D93800" />
		</linearGradient>
		<linearGradient id={`${uid}-blue`} x1="126" y1="36" x2="216" y2="220" gradientUnits="userSpaceOnUse">
			<stop offset="0%" stop-color="#06B6D4" />
			<stop offset="55%" stop-color="#0EA5E9" />
			<stop offset="100%" stop-color="#2563EB" />
		</linearGradient>
		<linearGradient id={`${uid}-blue-loop`} x1="60" y1="216" x2="222" y2="126" gradientUnits="userSpaceOnUse">
			<stop offset="0%" stop-color="#2563EB" />
			<stop offset="55%" stop-color="#06B6D4" />
			<stop offset="100%" stop-color="#38BDF8" />
		</linearGradient>
	</defs>

	<path
		fill={`url(#${uid}-orange-loop)`}
		d="M64 166C46 154 38 136 44 120C49 106 66 100 84 112L192 213C196.8 217.5 193.6 223 187 223H172C166.8 223 161.8 220.8 158 217L72 134C61 124 53 125 51 131C49 138 55 147 68 155L64 166Z"
	/>
	<path
		fill={`url(#${uid}-blue)`}
		d="M124 36H142C149.2 36 155.4 40.2 158.4 46.8L218 214C219.6 218.5 216.3 223 211.5 223H175C169.5 223 164.6 219.5 162.8 214.2L116 86L124 36Z"
	/>
	<path
		fill={`url(#${uid}-orange)`}
		d="M110 46.8C113 40.2 119.2 36 126.4 36H142C146.5 36 150.5 38 153 41C143.5 44.5 136.5 52.5 132.5 63L79.2 214.2C77.4 219.5 72.5 223 67 223H44.5C39.7 223 36.4 218.5 38 214L110 46.8Z"
	/>
	<path
		fill={`url(#${uid}-blue-loop)`}
		d="M64 213L172 112C190 100 207 106 212 120C217 134 211 150 196 161L191 148C202 141 207 134 205 128C203 122 195 123 184 134L98 217C94.2 220.8 89.2 223 84 223H69C62.4 223 59.2 217.5 64 213Z"
	/>
</svg>
