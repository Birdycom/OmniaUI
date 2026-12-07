// File: packages/vue/tests/chat.test.ts
// Map: attachment -> message (+ list) -> message thread (send) -> prose -> chart line (paths equal the snippet)
// Chat and content Vue wrappers: same markup as the snippets (classes, roles, ids), plus their emits and send handling.
import chartLineSnippet from '../../ui/snippets/chart-line.html?raw'
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import OcAttachment from '../src/components/OcAttachment.vue'
import OcAttachmentList from '../src/components/OcAttachmentList.vue'
import OcMessage from '../src/components/OcMessage.vue'
import OcMessageList from '../src/components/OcMessageList.vue'
import OcMessageThread from '../src/components/OcMessageThread.vue'
import OcProse from '../src/components/OcProse.vue'
import OcChartLine from '../src/components/OcChartLine.vue'

describe('OcAttachment', () => {
  it('derives the type and icon text and renders the upload state', async () => {
    const link = mount(OcAttachment, { props: { name: 'Plan.xlsx', size: '86 KB', href: '#p' } })
    expect(link.element.tagName).toBe('A')
    expect(link.classes()).toEqual(['oc-attachment', 'oc-attachment--sheet'])
    expect(link.attributes('download')).toBe('')
    expect(link.find('.oc-attachment__icon').text()).toBe('XLS')
    const up = mount(OcAttachment, { props: { name: 'Note.pdf', state: 'uploading', progress: 65, removable: true } })
    expect(up.classes()).toContain('oc-attachment--uploading')
    expect((up.element as HTMLElement).style.getPropertyValue('--oc-attachment-progress')).toBe('65%')
    expect(up.find('[role="status"]').text()).toBe('Uploading… 65%')
    await up.find('[aria-label="Cancel upload of Note.pdf"]').trigger('click')
    expect(up.emitted('remove')).toHaveLength(1)
  })

  it('OcAttachmentList renders the files in list items (0.18.1: passed in, no demo files)', () => {
    const items = [
      { name: 'Quote 1.pdf', size: '1.2 MB', href: '#quote.pdf' },
      { name: 'Measurements.xlsx', size: '86 KB', href: '#measurements.xlsx' },
      { name: 'Contract.docx', size: '240 KB', href: '#contract.docx' },
      { name: 'Plans.zip', size: '14.8 MB', href: '#plans.zip' },
    ]
    const w = mount(OcAttachmentList, { props: { stack: true, items } })
    expect(w.classes()).toEqual(['oc-attachment-list', 'oc-attachment-list--stack'])
    expect(w.findAll('li > a.oc-attachment')).toHaveLength(4)
  })
})

describe('OcMessage', () => {
  it('renders an outgoing bubble with quote, read receipt and actions', async () => {
    const w = mount(OcMessage, {
      props: { direction: 'out', continued: true, avatar: 'C6', time: '09:20', datetime: '2026-10-14T09:20', status: 'read', statusIcon: true, label: 'You, 09:20',
        quote: { href: '#q', sender: 'Lisa', text: 'Which?' }, text: 'Calacatta.', actions: [{ name: 'reply', label: 'Reply' }] },
    })
    expect(w.classes()).toEqual(['oc-message', 'oc-message--out', 'oc-message--continued'])
    expect(w.attributes('aria-label')).toBe('You, 09:20')
    expect(w.find('.oc-message__quote').attributes('href')).toBe('#q')
    expect(w.find('.oc-message__status--read svg').exists()).toBe(true)
    await w.find('[aria-label="Reply"]').trigger('click')
    expect(w.emitted('action')?.[0]).toEqual(['reply'])
  })

  it('OcMessageList renders dividers; empty without items (0.18.0); thumbnails share one list', () => {
    const empty = mount(OcMessageList)
    expect(empty.attributes('role')).toBe('log')
    expect(empty.attributes('aria-label')).toBe('Conversation')
    expect(empty.element.children).toHaveLength(0)
    const w = mount(OcMessageList, { props: { items: [{ divider: 'Today' }, { sender: 'Customer 1', avatar: 'C1', html: '<ul><li>A</li></ul>' }, { direction: 'out', avatar: 'C6', text: 'B' }, { divider: 'Closed', system: true }] } })
    expect(w.findAll('article.oc-message')).toHaveLength(2)
    expect(w.find('.oc-message-divider--system').attributes('role')).toBe('note')
    expect(w.find('.oc-message__text ul').exists()).toBe(true)
    const t = mount(OcMessage, { props: { avatar: 'C4', attachments: [{ kind: 'thumb', alt: 'A', art: 4 }, { kind: 'thumb', alt: 'B' }] } })
    expect(t.findAll('.oc-message__attachments > .oc-attachment-list > span.oc-attachment-thumb')).toHaveLength(2)
  })
})

describe('OcMessageThread', () => {
  it('renders header, menu, composer and overlay', () => {
    const w = mount(OcMessageThread, { props: { id: 't', busy: true, title: 'Kitchen worktop', menu: [{ name: 'unread', label: 'Mark as unread' }] } })
    expect(w.attributes('aria-labelledby')).toBe('t-title')
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.find('.oc-message-thread__icon-btn').attributes('popovertarget')).toBe('t-menu')
    expect(w.find('.oc-message-thread__scroll').attributes('aria-live')).toBe('polite')
    expect(w.find('textarea').attributes('name')).toBe('message')
    expect(w.find('.oc-message-thread__busy').attributes('role')).toBe('status')
  })

  it('calls @send and appends an outgoing bubble', async () => {
    const onSend = vi.fn()
    const w = mount(OcMessageThread, { props: { id: 't', onSend, messages: [{ divider: 'Today' }, { direction: 'out', avatar: 'C6', text: 'Calacatta matt, 20 mm.' }] } })
    const field = w.find('textarea').element as HTMLTextAreaElement
    field.value = 'Fine by me'
    await w.find('form').trigger('submit')
    await flushPromises()
    expect(onSend).toHaveBeenCalledWith('Fine by me')
    const last = w.findAll('article').at(-1)!
    expect(last.classes()).toContain('oc-message--out')
    expect(last.find('.oc-message__avatar').text()).toBe('C6')
    expect(last.find('.oc-message__status').text()).toBe('Sent')
    expect(field.value).toBe('')
  })

  it('0.18.0: without props no demo content; the composer, hint and busy texts stay', () => {
    const w = mount(OcMessageThread, { props: { id: 't' } })
    expect(w.attributes('aria-label')).toBe('Conversation')
    expect(w.attributes('aria-labelledby')).toBeUndefined()
    expect(w.find('.oc-message-thread__header').exists()).toBe(false)
    expect(w.find('article, .oc-message-divider, .oc-dropdown-menu, .oc-badge, .oc-avatar').exists()).toBe(false)
    expect(w.text()).not.toMatch(/Customer \d|Project 1|Urgent|Kitchen/)
    expect(w.find('textarea').attributes('placeholder')).toBe('Type your reply…')
    expect(w.find('.oc-chat-composer__hint').text()).toBe('Ctrl + Enter to send')
    expect(w.find('.oc-message-thread__busy strong').text()).toBe('Sending message…')
  })
})

describe('OcProse and OcChartLine', () => {
  it('OcProse renders its text and size modifiers (0.18.1: no demo article)', () => {
    const w = mount(OcProse, { props: { size: 'lg' }, slots: { default: '<p class="oc-prose-lead">Intro</p>' } })
    expect(w.classes()).toEqual(['oc-prose', 'oc-prose--lg'])
    expect(w.find('.oc-prose-lead').exists()).toBe(true)
    expect(mount(OcProse, { props: { as: 'div', full: true }, slots: { default: '<p>Own</p>' } }).html()).toBe('<div class="oc-prose oc-prose--full">\n  <p>Own</p>\n</div>')
  })

  it('OcChartLine computes the same paths, dots and axis as the snippet', () => {
    const snippet = chartLineSnippet
    const expected = [...snippet.matchAll(/class="oc-chart-line__path" d="([^"]+)"/g)].map((m) => m[1])
    const w = mount(OcChartLine, { props: {
      title: 'Visitors', sub: 'January – June 2026', label: 'Visitors per month',
      series: [{ name: 'Desktop', values: [186, 305, 237, 73, 209, 214] }, { name: 'Mobile', values: [80, 200, 120, 190, 130, 140] }],
      labels: ['January', 'February', 'March', 'April', 'May', 'June'], xLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    } })
    expect(w.findAll('.oc-chart-line__path').map((p) => p.attributes('d'))).toEqual(expected)
    expect(w.findAll('.oc-chart-line__y li').map((li) => li.text())).toEqual(['320', '240', '160', '80', '0'])
    expect(w.findAll('.oc-chart-line__x li').map((li) => li.text())[0]).toBe('Jan')
    const col = w.find('.oc-chart-line__col')
    expect(col.attributes('aria-label')).toBe('January: Desktop 186, Mobile 80')
    expect((col.find('.oc-chart-line__dot').element as HTMLElement).style.getPropertyValue('--y')).toBe('58.13%')
  })
})
