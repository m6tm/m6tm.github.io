<script lang="ts">
  import { _, json } from "svelte-i18n";

  type ExperienceItem = {
    role: string;
    company: string;
    location: string;
    period: string;
    highlights: string[];
  };

  let items = $derived(($json("experience.items") as ExperienceItem[] | undefined) ?? []);
</script>

<div class="section experience reveal" id="experience">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title">{$_("experience.title")}</h2>
      <p class="section-description">{$_("experience.description")}</p>
    </div>
    <ol class="timeline">
      {#each items as item}
        <li class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-card">
            <div class="timeline-head">
              <h3 class="timeline-role">{item.role}</h3>
              <span class="timeline-period">{item.period}</span>
            </div>
            <p class="timeline-company">{item.company} · {item.location}</p>
            <ul class="timeline-highlights">
              {#each item.highlights as highlight}
                <li>{highlight}</li>
              {/each}
            </ul>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</div>

<style>
  .timeline {
    list-style: none;
    margin: 0 auto;
    padding: 0 0 0 1.75rem;
    max-width: 860px;
    position: relative;
    border-left: 2px solid var(--border-strong);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .timeline-item {
    position: relative;
  }

  .timeline-dot {
    position: absolute;
    left: calc(-1.75rem - 7px);
    top: 1.5rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-subtle);
  }

  .timeline-card {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 1.25rem 1.5rem;
  }

  .timeline-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.25rem 1rem;
  }

  .timeline-role {
    margin: 0;
    font-size: 1.1rem;
    color: var(--text-primary);
  }

  .timeline-period {
    font-size: 0.85rem;
    color: var(--accent);
    white-space: nowrap;
  }

  .timeline-company {
    margin: 0.25rem 0 0.75rem;
    color: var(--text-secondary);
    font-size: 0.95rem;
  }

  .timeline-highlights {
    margin: 0;
    padding-left: 1.1rem;
    color: var(--text-secondary);
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .timeline-highlights li + li {
    margin-top: 0.3rem;
  }

  @media (max-width: 640px) {
    .timeline {
      padding-left: 1.25rem;
    }

    .timeline-dot {
      left: calc(-1.25rem - 7px);
    }

    .timeline-card {
      padding: 1rem 1.1rem;
    }
  }
</style>
