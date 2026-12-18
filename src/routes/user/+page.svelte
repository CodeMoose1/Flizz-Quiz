<script lang=ts>
    import { getSessions, removeSession, uploadAvatar } from "./remote";
    let { data } = $props();
</script>

<h1>{data.user.username}</h1>

<img src={data.user.avatarUrl} alt="pfp">
<form {...uploadAvatar} enctype="multipart/form-data">
  <input {...uploadAvatar.fields.file.as("file")} />
  <button>ladda upp</button>
</form>

<h2>Sessions</h2>
{#each await getSessions() as session, i}
    {@const remove = removeSession.for(session.id)}
    <h3>Expires at</h3>
    {session.expiresAt}
    <form {...remove}>
        <button>X</button>
    </form>
{/each}