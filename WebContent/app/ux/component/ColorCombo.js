/**
2022.08.11 김기형
콤보에 색상 아이콘 표시

뷰정의
xtype: 'color-picker',
fieldLabel: '라벨명',
queryMode: 'local',
displayField: 'title',
valueField: 'id',
bind: {
    store: '{cboStore_Result}'
}

스토어 데이터 형태
cboStore_Result: {
    data: [
        {id: 'OK', title: '합격', color: 'blue'},
        {id: 'NO', title: '불합격', color: 'red'},
    ]
}
**/

Ext.define('iPlusERP.ux.component.ColorCombo', {
    extend: 'Ext.form.field.ComboBox',
    xtype: 'color-picker',

    cls: Ext.baseCSSPrefix + 'calendar-picker-field',

    listConfig: {
        cls: Ext.baseCSSPrefix + 'calendar-picker-list',

        getInnerTpl: function (displayField) {
            return '<div class="' + Ext.baseCSSPrefix + 'calendar-picker-list-icon" style="background-color: {color};"></div>' +
                '<div class="' + Ext.baseCSSPrefix + 'calendar-picker-list-text">{' + displayField + '}</div>';
        },

        prepareData: function (data, index, record) {
            return {
                id: record.id,
                title: record.data.title,
                color: record.data.color
            };
        }
    },

    afterRender: function () {
        this.callParent();
        this.updateValue();
    },

    updateValue: function (gbn) {
        var me = this,
            el, record;

        me.callParent();

        record = me.valueCollection.first();

        if (me.rendered) {
            el = me.iconEl;

            if (!el) {
                me.iconEl = el = me.inputWrap.createChild({
                    cls: Ext.baseCSSPrefix + 'calendar-picker-field-icon'
                });
            }

            if (record) {
                el.setDisplayed(true);
                el.setStyle('background-color', record.data.color);
            }
            else {
                el.setDisplayed(false);
            }
        }
    }
});
