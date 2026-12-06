module.exports = {
  name: '.القائمة',
  alias: ['.menu', '.قايمة'],
  category: 'عام',
  run: async ({ reply, plugins }) => {
    let totalCommands = plugins.length
    let categories = [...new Set(plugins.map(p => p.category))]
    let totalCategories = categories.length
    let text = `°❀•°◌*•°🐉°•*◌°•❀°

👋┆ أهلاً ┆『 𝘒𝘦𝘳𝘰𝘭𝘰𝘴 𝘒𝘩𝘢𝘭𝘪𝘭 』
📂┆ الأوامر ┆『 ${totalCommands} 』
📂┆ الأقسام ┆『 ${totalCategories} 』
👨‍💻┆ المطور ┆『 𝘒𝘦𝘳𝘰𝘭𝘰𝘴 𝘒𝘩𝘢𝘭𝘪𝘭 』
『 𝙒𝙀𝙆𝘼 𝘽𝙊𝙏 』

°❀•°◌*•°🐉°•*◌°•❀°

👇 | اختار من الأزرار تحت

°❀•°◌*•°🐉°•*◌°•❀°`
    reply(text)
  }
}
