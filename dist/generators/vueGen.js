"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateVueComponent = void 0;
function generateVueComponent(componentName, theme = "light", props = {}, styling = "default", responsive = true, accessibility = true) {
    const themeStyles = getThemeStyles(theme);
    const componentProps = generateProps(props);
    const responsiveClasses = responsive ? generateResponsiveClasses() : "";
    const accessibilityProps = accessibility ? generateAccessibilityProps() : "";
    return `<template>
  <div 
    :class="[\`${componentName.toLowerCase()}-container\`, className]"
    @click="handleClick"
    :role="role"
    :tabindex="tabIndex"
    ${accessibilityProps}
    :style="computedStyles"
  >
    <slot>{{ children }}</slot>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

interface Props {
  children?: string;
  className?: string;
  disabled?: boolean;
  ${componentProps}
}

const props = withDefaults(defineProps<Props>(), {
  className: '',
  disabled: false
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const role = ref('button');
const tabIndex = computed(() => props.disabled ? -1 : 0);

const computedStyles = computed(() => ({
  ...themeStyles,
  cursor: props.disabled ? 'not-allowed' : 'pointer',
  opacity: props.disabled ? 0.6 : 1,
  ${responsiveClasses}
}));

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) {
    emit('click', event);
  }
};

const handleKeyDown = (event: KeyboardEvent) => {
  if ((event.key === 'Enter' || event.key === ' ') && !props.disabled) {
    event.preventDefault();
    emit('click', event as any);
  }
};
</script>

<style scoped>
.${componentName.toLowerCase()}-container {
  ${getBaseStyles(theme)}
  ${responsive ? getResponsiveStyles() : ""}
  ${accessibility ? getAccessibilityStyles() : ""}
}
</style>`;
    function getThemeStyles(theme) {
        const themes = {
            light: {
                backgroundColor: '#ffffff',
                color: '#333333',
                border: '1px solid #e0e0e0',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            },
            dark: {
                backgroundColor: '#1a1a1a',
                color: '#ffffff',
                border: '1px solid #333333',
                boxShadow: '0 2px 4px rgba(255,255,255,0.1)'
            },
            colorful: {
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#ffffff',
                border: 'none',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
            },
            minimal: {
                backgroundColor: 'transparent',
                color: '#333333',
                border: '1px solid #f0f0f0',
                boxShadow: 'none'
            },
            corporate: {
                backgroundColor: '#f8f9fa',
                color: '#212529',
                border: '1px solid #dee2e6',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
            },
            creative: {
                background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                color: '#ffffff',
                border: 'none',
                boxShadow: '0 8px 32px rgba(255, 107, 107, 0.3)'
            }
        };
        return themes[theme] || themes.light;
    }
    function getBaseStyles(theme) {
        return `
    padding: 16px;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    
    &:active {
      transform: translateY(0);
    }
    
    &:focus {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
  `;
    }
    function getResponsiveStyles() {
        return `
    @media (max-width: 768px) {
      padding: 12px;
      font-size: 12px;
      min-height: 40px;
    }
    
    @media (max-width: 480px) {
      padding: 8px;
      font-size: 11px;
      min-height: 36px;
    }
  `;
    }
    function getAccessibilityStyles() {
        return `
    &:focus-visible {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
    
    &[aria-disabled="true"] {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;
    }
    function generateProps(props) {
        return Object.keys(props).map(key => {
            const value = props[key];
            const type = typeof value === 'string' ? 'string' :
                typeof value === 'number' ? 'number' :
                    typeof value === 'boolean' ? 'boolean' : 'any';
            return `${key}?: ${type};`;
        }).join('\n  ');
    }
    function generateResponsiveClasses() {
        return `
    '@media (max-width: 768px)': {
      padding: '12px',
      fontSize: '12px'
    },
    '@media (max-width: 480px)': {
      padding: '8px',
      fontSize: '11px'
    }`;
    }
    function generateAccessibilityProps() {
        return `
    :aria-label="\`${componentName} component\`"
    :aria-disabled="disabled"
    @keydown="handleKeyDown"`;
    }
}
exports.generateVueComponent = generateVueComponent;
