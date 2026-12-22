<script lang="ts">
	import PageHeader from '$lib/components/ui/PageHeader.svelte';
	import LessonList from '$lib/components/product/LessonList.svelte';
	let { data } = $props();
</script>

<svelte:head><title>PM Academy · TPC Studio</title></svelte:head>
<PageHeader title="PM Academy" />
<LessonList lessons={data.lessons} today={data.today} />
