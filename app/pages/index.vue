<script lang="ts" setup>
  import { computed, ref } from "vue";
  import { useI18n } from "vue-i18n";
  import { githubUrl } from "~/utils/options";
  import BaseButton from "~/components/base/BaseButton.vue";
  import FaqAccordion from "~/components/accordions/FaqAccordion.vue";
  import FeaturesSlider from "~/components/sliders/FeaturesSlider.vue";

  type Installer = "npm" | "pnpm" | "yarn";

  const BLOCK = "index";

  const INSTALLERS: Record<Installer, { install: string; run: string }> = {
    npm: {
      install: "npm install",
      run: "npm run dev",
    },
    pnpm: {
      install: "pnpm install",
      run: "pnpm dev",
    },
    yarn: {
      install: "yarn",
      run: "yarn dev",
    },
  };

  const installers = Object.keys(INSTALLERS) as Installer[];

  const { t } = useI18n();

  const actualInstaller = ref<Installer>("npm");

  function setInstaller(value: string) {
    if (value === "npm" || value === "pnpm" || value === "yarn") actualInstaller.value = value;
  }

  const installerCommands = computed(() => INSTALLERS[actualInstaller.value]);

  const buttons = computed(() => [
    {
      id: "get-started",
      label: t("index.get_started"),
      to: "#get-started",
    },
    {
      id: "features",
      label: t("index.features"),
      to: "#features",
    },
    {
      id: "functions",
      label: t("index.core-features"),
      to: "#core-features",
    },
    {
      id: "github",
      label: t("index.view_on_github"),
      to: githubUrl,
      blank: true,
    },
  ]);

  const items = computed(() => [
    { icon: "my-icon:nuxt", text: t("index.item.template_with_vue_and_nuxt") },
    { icon: "my-icon:machine", text: t("index.item.build_and_launch_faster") },
    { icon: "my-icon:tools", text: t("index.item.tooling_ready") },
    { icon: "my-icon:plug", text: t("index.item.plugins_integrations") },
    { icon: "my-icon:ts", text: t("index.item.written_in_typescript") },
    { icon: "my-icon:layout", text: t("index.item.reset_variables_and_mixins_in_scss") },
  ]);

  definePageMeta({
    title: `Home`,
    description: "",
    url: "/",
    keywords: [
      "nuxt",
      "template",
      "boilerplate",
      "vue",
      "typescript",
      "scss",
      "translation",
      "i18n",
    ],
  });
</script>

<template>
  <section :class="BLOCK">
    <div :class="`${BLOCK}__head`">
      <div :class="`${BLOCK}__info-wrapper`">
        <p :class="`${BLOCK}__heading`">{{ t("index.nuxt") }}</p>
        <h1 :class="`${BLOCK}__text`">{{ t("index.thomas_template") }}</h1>
        <p :class="`${BLOCK}__text ${BLOCK}__text--thin`">
          {{ t("index.with_this_template_you_can_build_interactive_apps_faster_and_easier") }}
        </p>
        <div :class="`${BLOCK}__buttons-wrapper`">
          <BaseButton
            v-for="button in buttons"
            :key="button.id"
            :class="[
              `${BLOCK}__head-button`,
              { [`${BLOCK}__head-button--primary`]: button.id === 'get-started' },
            ]"
            :variant="button.id === 'get-started' ? 'primary' : 'outline'"
            :label="button.label"
            :target="button.blank ? '_blank' : '_self'"
            :to="button.to"
            hover-effect="opacity"
            tag="NuxtLink"
          />
        </div>
      </div>
    </div>

    <div :class="`${BLOCK}__container`">
      <div :class="`${BLOCK}__grid`">
        <div v-for="item in items" :key="item.text" :class="`${BLOCK}__item`">
          <span :class="`${BLOCK}__item-heading`"
            ><Icon :name="item.icon" size="24" aria-hidden="true"
          /></span>
          <p :class="`${BLOCK}__item-text`">{{ item.text }}</p>
        </div>
      </div>
    </div>

    <div id="get-started" :class="`${BLOCK}__container ${BLOCK}__container--link`">
      <div :class="`${BLOCK}__separator`">
        <hr :class="`${BLOCK}__hr`" />
        <span :class="`${BLOCK}__separator-title`">
          {{ t("index.get_started-section.title") }}
        </span>
        <hr :class="`${BLOCK}__hr`" />
      </div>
      <div>
        <div :class="`${BLOCK}__core-text`">
          <p>{{ t("index.get_started-section.description") }}</p>
          <p>{{ t("index.get_started-section.how_to_install") }}</p>
          <div :class="`${BLOCK}__install-project`">
            <div :class="`${BLOCK}__install-project-step`">
              <div :class="`${BLOCK}__install-project-step-header`">
                <p>{{ t("index.get_started-section.step_1") }}</p>
                <BaseCopyButton
                  :text="`git clone ${githubUrl}`"
                  :label="t('index.copy_command', { step: t('index.get_started-section.step_1') })"
                />
              </div>
              <div :class="`${BLOCK}__code-wrapper`">
                <code :class="`${BLOCK}__code`"> git clone {{ githubUrl }} </code>
              </div>
            </div>
            <div :class="`${BLOCK}__install-project-step`">
              <div :class="`${BLOCK}__install-project-step-header`">
                <p>{{ t("index.get_started-section.step_2") }}</p>
                <BaseCopyButton
                  :text="installerCommands.install"
                  :label="t('index.copy_command', { step: t('index.get_started-section.step_2') })"
                />
              </div>
              <div :class="`${BLOCK}__code-wrapper`">
                <code :class="`${BLOCK}__code`">
                  {{ installerCommands.install }}
                </code>
              </div>
            </div>
            <div :class="`${BLOCK}__install-project-step`">
              <div :class="`${BLOCK}__install-project-step-header`">
                <p>{{ t("index.get_started-section.step_3") }}</p>
                <BaseCopyButton
                  :text="installerCommands.run"
                  :label="t('index.copy_command', { step: t('index.get_started-section.step_3') })"
                />
              </div>
              <div :class="`${BLOCK}__code-wrapper`">
                <code :class="`${BLOCK}__code`">
                  {{ installerCommands.run }}
                </code>
              </div>
            </div>
          </div>
          <BaseSelectMenu
            :model-value="actualInstaller"
            :options="installers.map((value) => ({ value, label: value }))"
            :label="t('index.package_manager')"
            :class="`${BLOCK}__installer`"
            @update:model-value="setInstaller"
          />
          <h3 :class="`${BLOCK}__hook`">
            {{ t("index.build_in_minutes_scale_for_years") }}
          </h3>
          <p>{{ t("index.get_started-section.philosophy_title") }}</p>
          <p>{{ t("index.get_started-section.philosophy_speed") }}</p>
          <p>{{ t("index.get_started-section.philosophy_scalability") }}</p>
          <p>{{ t("index.get_started-section.philosophy_dx") }}</p>
          <p>{{ t("index.get_started-section.docs") }}</p>
          <p>{{ t("index.get_started-section.see_readme_file") }}</p>
        </div>
      </div>
    </div>

    <div id="features" :class="`${BLOCK}__container ${BLOCK}__container--link`">
      <div :class="`${BLOCK}__separator`">
        <hr :class="`${BLOCK}__hr`" />
        <span :class="`${BLOCK}__separator-title`">
          {{ t("index.features-section.title") }}
        </span>
        <hr :class="`${BLOCK}__hr`" />
      </div>
      <div>
        <div :class="`${BLOCK}__core-text`">
          <p>{{ t("index.features-section.description") }}</p>
          <p>{{ t("index.features-section.modern_stack") }}</p>
          <p>{{ t("index.features-section.tooling") }}</p>
          <p>{{ t("index.features-section.best_practices") }}</p>
        </div>
      </div>
    </div>

    <div id="core-features" :class="`${BLOCK}__container ${BLOCK}__container--link`">
      <div :class="`${BLOCK}__separator`">
        <hr :class="`${BLOCK}__hr`" />
        <span :class="`${BLOCK}__separator-title`">
          {{ t("index.core_features-section.title") }}
        </span>
        <hr :class="`${BLOCK}__hr`" />
      </div>
    </div>
    <FeaturesSlider />
    <div :class="`${BLOCK}__container`">
      <div>
        <div :class="`${BLOCK}__core-text`">
          <p :class="`${BLOCK}__core-features-title`">
            {{ t("index.core_features-section.architecture_title") }}
          </p>
          <div :class="`${BLOCK}__core-features-item`">
            <p>{{ t("index.core_features-section.architecture_desc") }}</p>
          </div>
          <p :class="`${BLOCK}__core-features-title`">
            {{ t("index.core_features-section.typescript_title") }}
          </p>
          <div :class="`${BLOCK}__core-features-item`">
            <p>{{ t("index.core_features-section.typescript_desc") }}</p>
          </div>
          <p :class="`${BLOCK}__core-features-title`">
            {{ t("index.core_features-section.scss_title") }}
          </p>
          <div :class="`${BLOCK}__core-features-item`">
            <p>{{ t("index.core_features-section.scss_desc") }}</p>
          </div>
        </div>
      </div>
    </div>

    <div id="faq" :class="`${BLOCK}__container ${BLOCK}__container--link`">
      <div :class="`${BLOCK}__separator`">
        <hr :class="`${BLOCK}__hr`" />
        <span :class="`${BLOCK}__separator-title`">
          {{ t("index.faq-section.title") }}
        </span>
        <hr :class="`${BLOCK}__hr`" />
      </div>
      <FaqAccordion />
    </div>
  </section>
</template>

<style lang="scss" scoped>
  .index {
    &__head {
      @include container($default-max-width, 1.5rem);

      padding-top: calc(#{$header-height} + 5rem);
      padding-bottom: 4rem;
      text-align: center;

      @include breakpoint($breakpoint-m) {
        padding-top: calc(#{$header-height} + 7rem);
      }
    }

    &__info-wrapper {
      max-width: 48rem;
      margin-inline: auto;
    }

    &__heading {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.375rem 0.75rem;
      border-radius: var(--radius-pill);
      background: var(--card);
      color: var(--muted-foreground);
      box-shadow: 0 0 0 1px var(--border);
      font-size: 0.75rem;
      font-weight: 500;

      &::before {
        content: "";
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 50%;
        background: var(--primary);
      }
    }

    &__text {
      margin-top: 1.25rem;
      font-size: clamp(3rem, 7vw, 4.5rem);
      font-weight: 600;
      line-height: 0.95;
      letter-spacing: -0.025em;
      text-wrap: balance;

      &--thin {
        max-width: 32rem;
        margin: 1.5rem auto 0;
        color: var(--muted-foreground);
        font-size: 1rem;
        font-weight: 400;
        line-height: 1.75;
        letter-spacing: normal;
        text-wrap: pretty;
      }
    }

    &__buttons-wrapper {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
      margin-top: 2rem;
    }

    &__head-button {
      min-height: 2.75rem;
      padding-inline: 1.25rem;
    }

    &__container {
      @include container($default-max-width, 1.5rem);

      margin-block: 0 5rem;

      &--link {
        scroll-margin-top: calc(#{$header-height} + 2rem);
      }
    }

    &__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;

      @include breakpoint($breakpoint-s) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @include breakpoint($breakpoint-l) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    &__item,
    &__install-project-step,
    &__core-features-item {
      background: var(--card);
      border-radius: var(--radius-card);
      box-shadow: 0 0 0 1px var(--border);
    }

    &__item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
      min-height: 8rem;
    }

    &__item-heading {
      display: grid;
      flex-shrink: 0;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border-radius: 0.75rem;
      background: var(--background);
      box-shadow: 0 0 0 1px var(--border);
      color: var(--foreground);
    }

    &__item-text {
      color: var(--muted-foreground);
      font-size: 0.875rem;
      line-height: 1.5;
    }

    &__separator {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    &__hr {
      width: 100%;
      border: 0;
      border-top: 1px solid var(--border);
    }

    &__separator-title {
      flex-shrink: 0;
      font-size: 1.125rem;
      font-weight: 600;
      letter-spacing: -0.025em;
    }

    &__core-text {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      color: var(--muted-foreground);
      font-size: 0.875rem;
      line-height: 1.75;
    }

    &__install-project {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;
      margin-top: 1rem;

      @include breakpoint($breakpoint-l) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    &__install-project-step {
      min-width: 0;
      overflow: hidden;
      border-radius: 0.75rem;
    }

    &__install-project-step-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.5rem 0.75rem;
      border-bottom: 1px solid var(--border);
      font-size: 0.75rem;
      font-weight: 500;
    }

    &__code-wrapper {
      overflow-x: auto;
      padding: 1.25rem 1rem;
      color: var(--foreground);
      font-size: 0.75rem;
    }

    &__code {
      white-space: nowrap;
      font-family: "Geist Mono", ui-monospace, monospace;
    }

    &__installer {
      width: 8rem;
      align-self: flex-end;
    }

    &__hook {
      margin-block: 3rem 1rem;
      text-align: center;
      color: var(--foreground);
      font-size: clamp(1.5rem, 4vw, 2.25rem);
      font-weight: 600;
      line-height: 1.2;
      letter-spacing: -0.025em;
    }

    &__core-features-title {
      margin-top: 1rem;
      color: var(--foreground);
      font-size: 1.125rem;
      font-weight: 600;
      letter-spacing: -0.025em;
    }

    &__core-features-item {
      padding: 1.5rem;
    }
  }
</style>
