// Keep dynamic edition selection in one module so it can also be inlined for file://.
export default { build: { rolldownOptions: { output: { codeSplitting: false } } } }
