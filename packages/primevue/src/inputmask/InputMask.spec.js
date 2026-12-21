import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import InputMask from './InputMask.vue';

describe('InputMask.vue', () => {
    it('should exist', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99-999999',
                placeholder: '99-999999'
            }
        });

        expect(wrapper.find('.p-inputmask.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-inputmask.p-component').attributes().placeholder).toBe('99-999999');

        const event = { target: { value: '1' } };

        await wrapper.vm.onInput(event);

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['1']);
    });

    it.each([null, ''])('clears the unmasked value when the model is reset to %j', async (emptyValue) => {
        vi.useFakeTimers();
        const wrapper = mount(InputMask, {
            props: {
                modelValue: '',
                mask: '99-999',
                unmask: true
            }
        });

        try {
            await wrapper.setProps({ modelValue: '12345' });
            vi.advanceTimersByTime(10);
            await nextTick();
            expect(wrapper.find('input').element.value).toBe('12-345');
            const previousUpdates = wrapper.emitted('update:modelValue')?.length ?? 0;

            await wrapper.setProps({ modelValue: emptyValue });
            vi.advanceTimersByTime(10);
            await nextTick();
            expect(wrapper.find('input').element.value).toBe('');
            expect(wrapper.emitted('update:modelValue')?.slice(previousUpdates)).toEqual([['']]);
        } finally {
            wrapper.unmount();
            vi.useRealTimers();
        }
    });

    it('keydown event', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99/99/9999'
            }
        });

        const event = { target: { value: '1' } };

        await wrapper.vm.onKeyDown(event);

        expect(wrapper.emitted().keydown[0]).toEqual([event]);
    });
});
