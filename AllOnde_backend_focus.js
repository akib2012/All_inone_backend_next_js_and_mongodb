/// simple curs ooperaction:

app.get("/apps", async (req, res) => {
  try {
    const apps = await appsCollection.find().toArray();
    res.send(apps);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


/// for  find with params :

app.get("/apps/:id", async (req, res) => {
  try {
    const appId = req.params.id;

    if (appId.length != 24) {
      res.status(400).json({ error: "Invalid ID" });  // her res.send na : ress.json holo !!
      return;
    }
    const query = new ObjectId(appId);  /**  mongo er object id er sht emilanor jonno ada create kore milise akhane !!!! */
    const app = await appsCollection.findOne({ _id: query });
    res.json(app);  //  here also send a json type data !!
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});




/// limit and skip in data : 


app.get("/apps", async (req, res) => {
  try {
    const {limit, skip} = req.query;
    console.log(limit)
    const apps = await appsCollection
    
    .find()
    .limit(Number(limit))
    .skip(Number(skip))
    .project({description: 0, ratings: 0})
    .toArray();
    res.send(apps);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


/// count tootal collections from a dataset 

  const tottal = await appsCollection.countDocuments();

/* fromt this i can found the tottal number of data her is number: */



/// 