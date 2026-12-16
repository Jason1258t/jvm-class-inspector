# jvm-class-inspector

Чтение JVM class-файлов и анализ ссылок байткода в Node.js без JDK и runtime-зависимостей. Получает Buffer отдельного class-файла; чтение jar/ZIP выполняет вызывающий код. Node.js 22 или новее.

## Установка и API

```sh
npm install jvm-class-inspector
```

```js
import { readFile } from 'node:fs/promises';
import { parseClassFull, codeRefs, parseClass, clinitValues } from 'jvm-class-inspector';
const bytes = await readFile('Example.class');
const cls = parseClassFull(bytes);
console.log(cls.name, cls.superName, cls.annotations);
for (const method of cls.methods) {
  console.log(method.name, method.desc, codeRefs(cls, method));
}
const compact = parseClass(bytes);
console.log(clinitValues(compact));
```

- parseClass: компактное представление с constant pool, полями, методами и bootstrap methods.
- parseClassFull: аннотации класса/полей/методов, номера строк, локальные переменные и исходный файл.
- instructions: линейный проход инструкций, включая switch и wide.
- codeRefs: вызовы, поля, классы, строки и lambda handles с pc/строкой.
- enumConstants, clinitValues, lambdaTargets: эвристический разбор статической инициализации и лямбд.
- fieldType, methodTypes, methodSig, javaName, modifiers: форматирование дескрипторов и флагов.

Доступны также входы `jvm-class-inspector/classfile` и `jvm-class-inspector/bytecode`. Строки constant pool декодируются как modified UTF-8, включая null и дополнительные Unicode-символы.

## Границы

Это инспектор, не JVM verifier и не полноценный декомпилятор. Анализ clinit эвристический, не исполняет Java-код и не гарантирует вычисление произвольного control flow. Принято для первого API: long-константы представлены Number для совместимости с исходными потребителями; за пределами безопасного целого диапазона возможна потеря точности. Пакет не предназначен для записи class-файлов или бинарного round-trip. Неизвестный constant-pool tag и повреждённые инструкции приводят к ошибке; полная проверка структурной корректности class-файла остаётся вне области инспектора.

## Разработка

`npm ci`, `npm run check`, `npm pack --dry-run`. Пакет содержит ESM-модули; сборка и установленный Java runtime для использования не требуются.

[Происхождение кода](SOURCE.md). [MIT](LICENSE).
