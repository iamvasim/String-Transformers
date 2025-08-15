
        const input = document.querySelector('.input-field')
        const lowerCaseOutput = document.querySelector('#lowercase span')
        const upperCaseOutput = document.querySelector('#uppercase span')
        const camelCaseOutput = document.querySelector('#camelcase span')
        const pascalCaseOutput = document.querySelector('#pascalcase span')
        const snakeCaseOutput = document.querySelector('#snakecase span')
        const kebabCaseOutput = document.querySelector('#kebabcase span')
        const trimOutput = document.querySelector('#trim span')

        function capitalizeString(str) {
            if (!str) return str
            return str[0].toUpperCase() + str.slice(1, str.length)
        }

        function camelCase(str) {
            const lowerCaseString = str.toLowerCase()
            const wordsArray = lowerCaseString.split(' ')
            const finalArray = wordsArray.map((word, i) => {
                if (i === 0) return word
                return capitalizeString(word)
            })
            return finalArray.join('')
        }

        function pascalCase(str) {
            const lowerCaseString = str.toLowerCase()
            const wordsArray = lowerCaseString.split(' ')
            const finalArray = wordsArray.map((word) => {
                return capitalizeString(word)
            })
            return finalArray.join('')
        }

        function snakeCase(str) {
            return str.replaceAll(' ', '_')
        }

        function kebabCase(str) {
            return str.replaceAll(' ', '-')
        }

        function trim(str) {
            return str.replaceAll(' ', '')
        }

        function updateScreen() {
            const value = input.value.trim()
            lowerCaseOutput.innerText = value.toLowerCase()
            upperCaseOutput.innerText = value.toUpperCase()
            camelCaseOutput.innerText = camelCase(value)
            pascalCaseOutput.innerText = pascalCase(value)
            snakeCaseOutput.innerText = snakeCase(value)
            kebabCaseOutput.innerText = kebabCase(value)
            trimOutput.innerText = trim(value)
        }

        // Initial update
        updateScreen()

        // Update on input
        input.addEventListener('input', updateScreen)

        // Add some sample text on first load for demonstration
        setTimeout(() => {
            if (!input.value) {
                input.value = 'hello world example'
                updateScreen()
            }
        }, 1000)
  