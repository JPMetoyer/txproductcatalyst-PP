<script lang="ts">
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import LessonList from '$lib/components/product/LessonList.svelte';
	let { data } = $props();
</script>

<svelte:head><title>Resources · TPC Studio</title></svelte:head>
<PageHeader title="Resources" subtitle="What your teams are learning each week." />
<LessonList lessons={data.lessons} today={data.today} base="/mentor/academy" />
