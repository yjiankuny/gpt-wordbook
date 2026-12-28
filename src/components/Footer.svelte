<script>
  const currentYear = new Date().getFullYear();

  export let isWordPage = false;
</script>

<footer
  class="custom-footer w-full flex flex-col justify-center items-center mt-16! not-prose not-content"
  style={isWordPage ? 'margin-top: 1.5rem !important' : undefined}
  aria-label="网站页脚"
>
  <div class="rounded-[2rem] max-w-[60rem] mx-auto border border-white/[0.08] bg-white/[0.02] backdrop-blur-md [:root[data-theme='light']_&]:bg-black/[0.01] [:root[data-theme='light']_&]:border-black/[0.04]">
    <div class="px-6 sm:px-10 py-8">
      <div class="flex flex-col lg:flex-row gap-12 lg:gap-16">          
        <!-- Brand & Social -->
        <div class="flex flex-col items-start space-y-8 w-full lg:w-1/3">
          <div class="flex items-center gap-4 select-none">
            <a href="https://www.lovezy.win/" class="brand-link flex justify-center">
              <img class="inline" src="/favicon.svg" alt="AI单词书" width="28" height="28" loading="lazy" decoding="async" />
              <span class="text-xl font-bold tracking-tight !ml-3">AI单词书</span>
            </a>
          </div>
          

        <!-- Navigation Links -->
        <div class="grid grid-cols-2 md:grid-cols-2 flex-1 gap-10 lg:gap-12">
          {#each footerInfoArr as item (item.title)}
            <div class="flex flex-col space-y-6 !mt-0">
              <h3 class="!text-[16px] !mt-0 px-3 font-bold tracking-[0.2em] text-[var(--sl-color-gray-2)] uppercase opacity-80">
                {item.title}
              </h3>

              <ul class="space-y-4">
                {#each item.branch as citem}
                  <li>
                    <a 
                      href={citem.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      class="text-[var(--sl-color-gray-3)] text-[14px] inline-block px-3 py-1.5 -mx-3 rounded-lg transition-all duration-200 hover:bg-white/[0.1] [:root[data-theme='light']_&]:hover:bg-black/[0.06] hover:text-[var(--sl-color-text-accent)] focus-visible:outline-none no-underline border-none"
                    >
                      {citem.title}
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      </div>

      <!-- Bottom -->
      <div class="w-full pt-4 !mt-4 !md:mt-8 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-1 text-center md:text-left [:root[data-theme='light']_&]:border-black/[0.05]">
        <p class="text-[var(--sl-color-gray-4)] text-[13px] font-medium tracking-wide">
          © {currentYear} <a href="https://www.lovezy.win/" class="text-[var(--sl-color-gray-3)] px-2 py-1 rounded-md transition-all hover:bg-white/[0.1] bg-white/[0.1] [:root[data-theme='light']_&]:hover:bg-black/[0.06] hover:text-[var(--sl-color-text-accent)] decoration-none no-underline border-none">lovejade.cn</a> · 保留所有权利
        </p>
      </div>
    </div>
  </div>
</footer>
