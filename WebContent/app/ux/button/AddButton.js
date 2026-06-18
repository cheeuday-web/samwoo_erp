Ext.define('iPlusERP.ux.button.AddButton', {
    extend: 'Ext.button.Button',
    alias: 'widget.addButton',
    ui: 'default-small',
    margin: '0 5 0 0',

    initComponent: function () {
        var me = this;

        me.callParent(arguments);
    },

    listeners: {
        click: function (btn) {
            const grid = btn.up('grid');
            const store = grid.getStore();

            let columns = {};
            for (var i = 0; i < grid.columnManager.columns.length; i++) {
                const selCol = grid.columnManager.columns[i];
                if (selCol.xtype == 'gridcolumn') {
                    columns[selCol.dataIndex] = '';
                }
            }
            store.add(columns);
        }
    }
});