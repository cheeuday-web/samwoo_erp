Ext.define('iPlusERP.ux.button.DeleteButton', {
    extend: 'Ext.button.Button',
    alias: 'widget.deleteButton',
    ui: 'default-small',

    initComponent: function () {
        var me = this;

        me.callParent(arguments);
    },

    listeners: {
        click: function (btn) {

            const tabPanel = Ext.getCmp('ContentPanel');

            const grid = btn.up('grid');
            const store = grid.getStore();

            let isThere = false;
            let delItems = [];
            let items = [];
            store.each(function (record) {
                if (record.get('DELETE')) {
                    isThere = true;

                    record.set('FACTORY_CODE', gFactoryCode);
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'D');

                    delItems.push(record);
                    items.push(record.data);
                }
            });

            if (!isThere) {
                Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
                return;
            }

            Ext.MessageBox.show({
                title: replaceLocale(TITLE_INFO),
                msg: replaceLocale(MESSAGE_DELETE_GRID),
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                fn: function (mag) {
                    if (mag == 'yes') {

                        // tabPanel.getActiveTab().getEl().mask('데이터 처리중..');

                        store.sync({
                            success: function (response, response2) {
                                tabPanel.getActiveTab().getEl().unmask();

                                showToast(TITLE_INFO, MESSAGE_DELETE);
                                store.remove(delItems);
                            },
                            failure: function () {
                                tabPanel.getActiveTab().getEl().unmask();
                            }
                        });

                        // let params = {};
                        // params[store.proxy.itemVo] = Ext.encode(items);

                        // Ext.Ajax.request({
                        //     method: 'POST',
                        //     url: store.proxy.api.destroy,
                        //     params: params,
                        //     success: function (response) {

                        //         tabPanel.getActiveTab().getEl().unmask();

                        //         var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                        //         if (obj && obj.success == 'false') {
                        //             Ext.MessageBox.show({
                        //                 title: TITLE_ERROR,
                        //                 msg: obj.message,
                        //                 icon: Ext.MessageBox.ERROR,
                        //                 buttons: Ext.Msg.OK
                        //             });
                        //             return;
                        //         }

                        //         showToast(TITLE_INFO, MESSAGE_DELETE);
                        //         store.remove(delItems);
                        //     },
                        //     failure: function () {
                        //         tabPanel.getActiveTab().getEl().unmask();
                        //     },
                        // });
                    }
                }
            });
        }
    }
});