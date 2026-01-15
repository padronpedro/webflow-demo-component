import { Demo } from './Demo';
import { props } from '@webflow/data-types';
import { declareComponent } from '@webflow/react';

export default declareComponent(Demo, {
    name: 'Demo',
    description: 'A demo component',
    group: 'Info',
    props: {
        title: props.Text({
            name: "Title",
            defaultValue: "Hello World",
        }),
        content: props.Text({
            name: "Content",
            defaultValue: "Content",
        }),
    },
});