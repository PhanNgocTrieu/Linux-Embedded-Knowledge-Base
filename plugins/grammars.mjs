// Minimal TextMate grammars for languages Shiki does not bundle.

export const devicetree = {
    name: 'dts',
    scopeName: 'source.dts',
    aliases: ['devicetree', 'dtsi'],
    patterns: [
        { include: '#comments' },
        {
            name: 'keyword.control.directive.dts',
            match: '^\\s*(/dts-v1/|/plugin/|/delete-node/|/delete-property/|/include/|#include|#define|#if|#ifdef|#endif|#else)',
        },
        {
            name: 'string.quoted.double.dts',
            begin: '"',
            end: '"',
            patterns: [{ name: 'constant.character.escape', match: '\\\\.' }],
        },
        { name: 'string.quoted.angle.dts', match: '<[A-Za-z0-9_./-]+\\.(h|dtsi)>' },
        { name: 'variable.other.label.dts', match: '[A-Za-z_][A-Za-z0-9_]*(?=\\s*:)' },
        { name: 'variable.other.reference.dts', match: '&[A-Za-z_][A-Za-z0-9_]*' },
        { name: 'entity.name.tag.node.dts', match: '[A-Za-z0-9_,.+-]+(@[0-9a-fA-Fx,]+)?(?=\\s*\\{)' },
        { name: 'constant.numeric.dts', match: '\\b(0x[0-9a-fA-F]+|[0-9]+)\\b' },
        { name: 'constant.other.macro.dts', match: '\\b[A-Z][A-Z0-9_]{2,}\\b' },
        { name: 'support.type.property-name.dts', match: '[#A-Za-z0-9_,.+-]+(?=\\s*[=;])' },
    ],
    repository: {
        comments: {
            patterns: [
                { name: 'comment.line.double-slash.dts', match: '//.*$' },
                { name: 'comment.block.dts', begin: '/\\*', end: '\\*/' },
            ],
        },
    },
};

export const kconfig = {
    name: 'kconfig',
    scopeName: 'source.kconfig',
    aliases: ['Kconfig'],
    patterns: [
        { name: 'comment.line.number-sign.kconfig', match: '#.*$' },
        {
            name: 'keyword.control.kconfig',
            match: '^\\s*(config|menuconfig|menu|endmenu|choice|endchoice|if|endif|source|comment|mainmenu)\\b',
        },
        { name: 'storage.type.kconfig', match: '^\\s*(bool|tristate|string|hex|int|prompt)\\b' },
        {
            name: 'keyword.other.kconfig',
            match: '\\b(depends on|select|imply|default|range|help|visible if|def_bool|def_tristate|option|modules)\\b',
        },
        { name: 'string.quoted.double.kconfig', begin: '"', end: '"' },
        { name: 'constant.language.kconfig', match: '\\b(y|n|m)\\b' },
        { name: 'entity.name.type.kconfig', match: '\\b[A-Z][A-Z0-9_]+\\b' },
    ],
};
