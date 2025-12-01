const homeView = (req, res) => {
    try {
    res.render('layout/index');
    } catch (error) {
        console.log('Error', error);
        res.status(500).send('Error');
    }
};

export { homeView };